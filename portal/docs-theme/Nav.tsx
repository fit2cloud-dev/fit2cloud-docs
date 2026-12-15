// 覆盖 Rspress 原生 Nav：文档页只保留一层共享的门户 Header（Layout 的
// beforeNav 插槽），不再渲染第二层导航栏 <header class="rp-nav">。
// 原来在导航栏里的内容都已迁走：搜索框与「官网」入口在门户 Header 右侧
// （HeaderSearch），产品/版本切换在侧栏顶部的 DocSwitcher；nav 里的官网
// 链接也已在 config.ts 里移除。这里只保留 beforeNav / afterNav 插槽的位置
// 语义——它们由 Layout 使用，不依赖 Nav 返回值。
export function Nav() {
  return null;
}
