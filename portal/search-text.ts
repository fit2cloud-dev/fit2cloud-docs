import type { PageIndexInfo, RspressPlugin } from "@rspress/core";

// Rspress 内置搜索的索引由 dist/node/route/extractPageData.js 生成：它用
// remark-parse + remark-gfm（不带 MDX 扩展）解析页面，只把 image / html /
// mdxJsx* 这几类节点当作不可搜索内容跳过。于是下面这些源码会被当成正文收进索引：
//
// 1. MDX 里的 JSX 标签：`<img … />`、`<br />`、`<table>…</table>` 等。没有 MDX
//    扩展时它们被解析成 html 节点，但标签内部还嵌套着能匹配 HTML 的 Markdown
//    （例如 `<img>` 的 alt 里带引号），remark 会把外层拆成多个片段，拆出来的
//    `style={{…}}`、`src={…}`、`<br />` 就成了 text 节点进了索引，搜索
//    style / image / img 时就会命中这些代码。
// 2. 代码块里的模板标签与代码。索引不保留 ``` 标记，代码原样进入正文。
// 3. 没有管道符的紧凑表格分隔行（`---::---::…`）、引用式图片（`![x][x]`）
//    和 HTML 实体（`&check;`、`&lt;`）。
//
// 这里在 modifySearchIndexData 里对已生成的 title / content 再清洗一遍。
// 原则：能确认是完整标签才删；代码里的代码文本保留可检索，但不留下标签源码。

// 从 `text[start]`（一个 `<`）起按引号与花括号配对找出完整标签；配对失败
// 返回 -1。标签内部允许任意文本，MDX 的 `style={{…}}`、`src={…}` 都能覆盖。
function tagEnd(text: string, start: number) {
  let quote = "";
  let braces = 0;
  for (let i = start + 1; i < text.length; i++) {
    const char = text[i];
    if (quote) {
      if (char === quote) quote = "";
      continue;
    }
    if (char === '"' || char === "'") quote = char;
    else if (char === "{") braces++;
    else if (char === "}") braces = Math.max(0, braces - 1);
    else if (char === ">" && braces === 0) return i + 1;
    else if (char === "<" || char === "\n") return -1;
  }
  return -1;
}

const TAG_NAME = /^<\/?([A-Za-z][A-Za-z0-9-]*)/;

// 代码示例里的标签源码（见 stripCodeArtifacts）已经只剩标签名，把标签名后面
// 夹着的属性源码去掉：`img style=display:"block" src="/a.png" alt="图"` 变成
// `img`。属性值里可能还有空格（`alt="图 1"`），所以按开头到最后一个 `名字=`
// 切成属性名、属性值交替的片段。`img` 之类的标签名本身没有检索价值，整行
// 就是一段标签源码时直接删掉，不再留下 `img` 让「img」「image」命中图片。
const CODE_TAG_NAME = /^([A-Za-z][\w:.-]*)/;
const CODE_TAG_ATTRIBUTE_NAME = /([A-Za-z_$][\w:.$-]*):?[\w:.$:.-]*=/g;
// 模板和 Vue 指令属性名可以以 `:`、`@`、`#` 开头。
const CODE_TAG_ATTRIBUTE_LINE = /^[@:#%]?[A-Za-z_$][\w:.$-]*=/;
// `style="display:block"` 这类带冒号的属性值，或引号残缺的 `display:"block"`。
const CODE_TAG_ATTRIBUTE_VALUE = String.raw`=(?:"[^"]*"|'[^']*'|[\w.-]+:(?:"[^"]*"|'|$))`;
const CODE_TAG_VALUE = new RegExp(CODE_TAG_ATTRIBUTE_VALUE);
// 整段只剩属性值（标签名被前面的规则删掉），如 `style=…, src=…`，直接丢弃。
const ATTR_LEFTOVER = new RegExp(
  String.raw`^(?:[\w-]+:?[\w:.-]*` +
    CODE_TAG_ATTRIBUTE_VALUE +
    String.raw`,?\s*)+$`,
);
// 属性名出现在行首或空白之后的次数；一行里两处以上，基本就是标签或属性源码。
const ATTR_NAME_COUNT = /(?:^|\s)[A-Za-z_$][\w.$:-]*\s*(?:=|:|\s*:)/g;
// 清理后只剩标点、引号、闭合标签的行。
const PUNCTUATION_ONLY = /^[\s!"#$%&'()*+,./:;<=>?@[\\\]^_`{|}~-]*$/;
// 小写开头、不是 HTML 标签的 JSX 组件（`<video … />`、`<br />`）同样整段删除；
// 大写开头的组件名在正文里也可能是占位符（`<Ref>`），只去掉属性。
const JSX_ELEMENT_NAME = /^([a-z][\w.-]*)$/;

// 整行就是一个属性值（`width: "100%", borderRadius: "8px"` 这类被拆开的样式），
// 形如 `name: value` 的单个键值对（正文里的「名称：xxx」、类型定义里的
// `type: string`）除外。
const STYLE_VALUE_LINE =
  /^(?![\w.-]+\s*:\s*[\w.]+\s*,)(?:[\w.-]+\s*:\s*(?:"[^"]*"|'[^']*'|[\w.#%-]+)\s*,?\s*)+$/;

// 标签名单独成行（Rspress 把多行 JSX 拆成了多行），下一行是属性行（`controls`、
// `=> {` 这类）时它属于同一个多行标签；大写开头的名字可能是正文占位符，不动。
// 只剩标签名的行（清理过的 `<img>`）同样删除。
function isTagOpenLine(lines: string[], index: number) {
  const line = lines[index];
  if (line.trim() !== line || !JSX_ELEMENT_NAME.test(line)) return false;
  if (!(lines[index + 1] ?? "").trim()) return true;
  const next = (lines[index + 1] ?? "").trim();
  return CODE_ATTRIBUTE.test(next) || /^\W/.test(next) || next === "";
}

// 一行里属性名出现两处以上，就是标签或属性源码（`img style=… src=…`、
// `,margin:"16px auto",maxWidth:"100%"`）；只出现一次的多是正文（「名称：xxx」）。
function isAttributeLine(line: string) {
  return (line.match(ATTR_NAME_COUNT) ?? []).length >= 2;
}

function stripCodeTagLine(line: string) {
  const text = line.trim();
  if (
    ATTR_LEFTOVER.test(text) ||
    CODE_TAG_ATTRIBUTE_LINE.test(text) ||
    isAttributeLine(text)
  )
    return "";
  const name = CODE_TAG_NAME.exec(text)?.[1];
  if (!name) return line;
  const rest = text.slice(name.length);
  const starts = [...rest.matchAll(CODE_TAG_ATTRIBUTE_NAME)].map(
    (match) => match.index,
  );
  if (!starts.length) return line;
  const values = starts.map((start, index) =>
    rest.slice(start, starts[index + 1] ?? rest.length).trim(),
  );
  const source = values.filter((value) => CODE_TAG_VALUE.test(value)).length;
  return source * 2 >= values.length && JSX_ELEMENT_NAME.test(name) ? "" : line;
}

// 只删除能在同一段文本里找到完整标签的内容，找不到的一律保留，所以正文里的
// `a < b`、`x >= y` 不受影响。闭合标签无需要求有配对的开标签：Rspress 用
// 不带 MDX 扩展的解析器生成索引，页首的 `<div>` 开标签常被折叠成 html 节点，
// 只剩孤立的 `</div>`。
function stripTags(text: string) {
  let out = "";
  let i = 0;
  while (i < text.length) {
    const lt = text.indexOf("<", i);
    if (lt === -1) break;
    out += text.slice(i, lt);
    const end = tagEnd(text, lt);
    const name = end === -1 ? null : TAG_NAME.exec(text.slice(lt, end))?.[1];
    if (name) i = end;
    else {
      out += "<";
      i = lt + 1;
    }
  }
  out += text.slice(i);
  return out;
}

// 一个可能跨行的代码示例：`<标签` 开头（不带缩进也算，后面跟属性行或缩进行）
// 或代码属性行开头，到不缩进且不以 `<`/属性/`>` 开头的行结束，中间的空行
// 属于代码示例。文档里的 HTML 表格严格按缩进层级书写，每个单元格的缩进不
// 超过前一个单元格的开标签，所以不缩进的 `<tr>` 就结束了上一个单元格。
const CODE_ATTRIBUTE =
  /^(?:th:|v-|@[a-zA-Z]+=|:[a-zA-Z-]+=|className=|class=|style=|src=|href=|rel=|defer|xmlns|[a-z]+(?:-[a-z]+)?=)/;
const CODE_CONTINUATION = /^[</!?{>]/;

function codeRanges(lines: string[]) {
  const ranges: [number, number][] = [];
  const isAttribute = (line: string) => CODE_ATTRIBUTE.test(line.trim());
  for (let i = 0; i < lines.length; i++) {
    const body = lines[i].trim();
    const next = lines[i + 1] ?? "";
    const starts =
      /^<\/?[A-Za-z]/.test(body) ||
      (/^[</!?{]/.test(body) &&
        (lines[i] !== body || isAttribute(next) || /^[ \t]+\S/.test(next))) ||
      isAttribute(body);
    if (!starts) continue;
    let end = i;
    for (let j = i + 1; j < lines.length; j++) {
      const line = lines[j];
      if (line.trim() === "") {
        end = j;
        continue;
      }
      // 当前示例本身以标签开头时，不缩进的 `<tr>`、`<td>` 等是表格的下一行，
      // 仍属于同一组代码行（源文件里结构松散的 HTML 表格就是这样写的）。
      const sameBlock =
        /^<\/?[A-Za-z/!?]/.test(line.trim()) && /^<\/?[A-Za-z]/.test(body);
      if (
        sameBlock ||
        /^[ \t]/.test(line) ||
        CODE_CONTINUATION.test(line.trim()) ||
        isAttribute(line)
      ) {
        end = j;
        continue;
      }
      break;
    }
    ranges.push([i, end]);
    i = end;
  }
  return ranges;
}

// 按 `tagEnd` 的规则把一个完整的 `<…>` 换成标签名：`<img style={{…}} />` 变成
// `img`，搜索 img 仍能命中代码示例，但 style / src 这类属性源码不会进索引。
function tagName(text: string) {
  const end = tagEnd(text, 0);
  return end === -1 ? "" : (TAG_NAME.exec(text.slice(0, end))?.[1] ?? "");
}

// 代码示例里去掉标签源码：`<img`、`</div` 保留标签名、去掉 `<`；行尾的 `>`、
// 属性值两侧的引号和花括号去掉；整段示例就是一个标签时清理后为空。
function defangCodeLine(line: string) {
  let out = line
    // 先按配对规则整体替换，标签内部的引号、花括号里的 `>` 不会被误当成结尾。
    .replace(/<![^>]*>|<\/?[A-Za-z][^]*?>?$/g, tagName)
    .replace(/<\/?([A-Za-z][\w:.-]*)/g, (_match: string, name: string) => name)
    // 同一行里多个标签，第一个之后的标签只用 `>` 标记，这里一并去掉。
    .replace(/\s*\/?>\s*(?=[A-Za-z])/g, " ")
    .replace(/\s*\/?>\s*$/, "");
  while (out.startsWith(">")) out = out.slice(1);
  return out.replace(/[{}]/g, "");
}
// 表格结构在索引里按行排列（`tr>`、`td>`、`/td>`、`/tr>`），跨行标签的
// 残余碎片再次清理一遍。
function stripTableTags(line: string) {
  if (!/^\s*\/?t[dr]>/.test(line)) return line;
  const text = line.replace(/^\s*\/?t[dr]>/, "").trim();
  if (!text) return "";
  if (/^\/?t[dr]/.test(text)) return stripTableTags(text);
  return text;
}

function stripCodeArtifacts(text: string) {
  const lines = text.split("\n");
  for (const [start, end] of codeRanges(lines))
    for (let i = start; i <= end; i++)
      lines[i] = defangCodeLine(lines[i].replace(/^[ \t]+/, ""));
  // 多行 JSX 的剩余属性行（`controls`、`v-for="…"`、不带引号的 `style=…`）。
  const kept: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (isTagOpenLine(lines, i)) continue;
    const text = lines[i].trim();
    if (
      (JSX_ELEMENT_NAME.test(text) && isTagOpenLine(lines, i)) ||
      STYLE_VALUE_LINE.test(text) ||
      isAttributeLine(text)
    )
      continue;
    kept.push(lines[i].replace(/^\s*(?:<[^>]*>|\/?>)\s*$/, ""));
  }
  const result = kept
    .map(stripTableTags)
    .map((line) =>
      PUNCTUATION_ONLY.test(line.replace(/<\/?[^<>]*>/g, "")) ? "" : line,
    )
    .join("\n")
    .replace(/`/g, "");
  return /^\s*$/.test(result) ? "" : result;
}

// 源文件里的紧凑表格写成 `值 ---::---::---: 值` 或整行 `---::---::---:`，
// 分隔符会原样进索引。没有管道符的行里出现连续三个以上的 -/:、:|，
// 视为表格分隔，换成空格；含 `::` 指令、`---` 分隔线的行里通常没有长串分隔符，
// 不会被误伤。
function stripCompactTable(line: string) {
  if (line.includes("|")) return line;
  return line.replace(/[-:~]{3,}/g, (match: string) =>
    match.includes(":") || match.includes("~") ? " " : match,
  );
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ensp: " ",
  emsp: " ",
  thinsp: " ",
  trade: "™",
  copy: "©",
  reg: "®",
  mdash: "—",
  ndash: "—",
  hellip: "…",
  times: "×",
  middot: "·",
  bull: "•",
};

function decodeEntities(text: string) {
  return text.replace(
    /&(#x?[0-9a-f]+|[a-z][a-z0-9]+);/gi,
    (match: string, name: string) => {
      if (name[0] === "#") {
        const code =
          name[1] === "x" || name[1] === "X"
            ? parseInt(name.slice(2), 16)
            : parseInt(name.slice(1), 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : match;
      }
      return ENTITIES[name.toLowerCase()] ?? match;
    },
  );
}

const ENTITY_ONLY = /^&[a-z][a-z0-9]+;$/i;

export function cleanSearchText(text: string) {
  // 先解码实体再清理标签：源码里 `&lt;host&gt;` 这类转义写法解码后就是
  // `<host>`，必须与真正的标签一起处理，否则会以「合法正文」的样子留在索引里。
  // 单独成词的状态实体（&check;、&cross; 等）没有检索价值，直接丢弃。
  const decoded = text.replace(/\S+/g, (word) =>
    ENTITY_ONLY.test(word) ? "" : decodeEntities(word),
  );
  return (
    // 已是标签名开头的代码行（由 stripCodeArtifacts 产出），去掉属性源码。
    stripTags(
      stripCodeArtifacts(decoded).split("\n").map(stripCodeTagLine).join("\n"),
    )
      .split("\n")
      .map(stripCompactTable)
      // 只剩分隔符或标签名（`img`）的行直接丢弃。
      .filter((line) => {
        const text = stripCompactTable(line).trim();
        return (
          (text !== "" || /[^ -~]/.test(line)) && !JSX_ELEMENT_NAME.test(text)
        );
      })
      .join("\n")
      // 引用式图片 ![alt][id] 与图片的 alt 文本一起去掉；文字链接保留文字。
      .replace(/!\[[^\]]*\](?:\([^)]*\)|\[[^\]]*\])/g, "")
      .replace(/(^|\n)[ \t]*\[[^\]]*\]\([^)]*\)/g, "$1")
      .replace(/\u00a0/g, " ")
      // 单字符 HTML 标签（`<a>`、`<b>`）以及解码前的转义写法 `&lt;a&gt;`
      // 在索引里没有检索价值，丢弃。泛型占位符（`<T>`）不在小写命名范围内。
      .replace(/<(?:[A-Za-z]|[\u4e00-\u9fff])>/g, "")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  );
}

export function searchTextPlugin(): RspressPlugin {
  return {
    name: "docs-search-text",
    // page.content / page.title 是 Rspress 生成的搜索索引字段。
    async modifySearchIndexData(pages: PageIndexInfo[]) {
      for (const page of pages) {
        if (typeof page.content === "string")
          page.content = cleanSearchText(page.content);
        if (typeof page.title === "string")
          page.title = cleanSearchText(page.title);
      }
    },
  };
}
