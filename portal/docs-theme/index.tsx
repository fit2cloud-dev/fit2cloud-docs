import { Layout as OriginalLayout } from "@rspress/core/theme-original";
import { Search } from "@rspress/core/theme-original";
import { FooterColumns } from "../../theme/FooterColumns";
import { Assistant } from "../shared/Layout";
import { Header } from "../shared/Header";
import projects from "../projects.json";
import { DocSwitcher } from "./DocSwitcher";
import "../shared/assistant.css";
import "./index.css";

export * from "@rspress/core/theme-original";
export { Link } from "./Link";
export { Nav } from "./Nav";

const project = projects.find((item) => item.id === __DOCS_PROJECT__);

// 文档站只保留一层门户 Header：原生第二层导航栏（<header class="rp-nav">）
// 由 ./Nav 覆盖成一个空组件，不再渲染。原来导航栏里的内容都已迁走——搜索框
// 与「官网」入口放进 Header 的 aside 插槽（Rspress 原生 Search 组件原样使用，
// 交互和样式不变），产品/版本切换在侧栏顶部的 DocSwitcher。
function HeaderSearch() {
  if (!project) return null;
  return (
    <>
      <Search />
      <a
        className="portal-nav-aside-link"
        href={project.website}
        target="_blank"
        rel="noreferrer"
      >
        官网
      </a>
    </>
  );
}

export function Layout() {
  return (
    <>
      <OriginalLayout
        beforeNav={<Header aside={<HeaderSearch />} />}
        beforeSidebar={<DocSwitcher />}
        bottom={__DOCS_PROJECT__ === "halo" ? <FooterColumns /> : undefined}
      />
      <Assistant />
    </>
  );
}
