interface HastNode {
  type?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
}

/**
 * Rspress 内置 rehypeHeaderAnchor 会给每个标题插入一个文本为 `#` 的锚点链接。
 * 这里在内置插件之后运行，把该锚点的文本置空，保留 href / aria-hidden 等属性，
 * 只去掉可见的 `#` 字符。
 */
export function headerAnchorText() {
  return (tree: HastNode) => {
    const walk = (node: HastNode) => {
      if (!node || typeof node !== "object") return;

      const rawClassName = node.properties?.className;
      const classNames = Array.isArray(rawClassName)
        ? rawClassName.map(String)
        : String(rawClassName ?? "").split(/\s+/);

      if (node.type === "element" && classNames.includes("rp-header-anchor")) {
        node.children = (node.children ?? []).map((child) =>
          child?.type === "text" ? { ...child, value: "" } : child,
        );
      }

      (node.children ?? []).forEach(walk);
    };

    walk(tree);
  };
}
