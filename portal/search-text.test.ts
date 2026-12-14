import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanSearchText } from "./search-text.ts";

test("strip HTML and JSX tags from indexed text", () => {
  assert.equal(
    cleanSearchText(
      '<table>\n<tr>\n<td><img style={{width: "100%"}} src="/img/a.png" alt="图 1" /></td>\n</tr>\n</table>',
    ),
    "",
  );
  assert.equal(cleanSearchText("点击 <Web 终端>按钮"), "点击 按钮");
  assert.equal(cleanSearchText("a <b> bold </b> c"), "a bold c");
});

test("decode entities before stripping so escaped tags are removed too", () => {
  assert.equal(cleanSearchText("访问 &lt;host&gt;:8001"), "访问 :8001");
  assert.equal(cleanSearchText("风格为 &lt;auto&gt;"), "风格为");
  assert.equal(cleanSearchText("&lt;img src=&quot;a.png&quot; /&gt;"), "");
});

test("drop leftover code artifacts but keep searchable text", () => {
  assert.equal(cleanSearchText("---::---::---: 值"), "值");
  assert.equal(cleanSearchText("![img][img] 说明"), "说明");
});
