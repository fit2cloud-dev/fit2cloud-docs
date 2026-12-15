import { Layout as OriginalLayout } from "@rspress/core/theme-original";
import { Search } from "@rspress/core/theme-original";
import { FooterColumns } from "../../theme/FooterColumns";
import { Header } from "../shared/Header";
import projects from "../projects.json";
import { DocSwitcher } from "./DocSwitcher";
import { ProjectTitle } from "./ProjectTitle";
import "./index.css";

export * from "@rspress/core/theme-original";
export { Link } from "./Link";

const project = projects.find((item) => item.id === __DOCS_PROJECT__);

// 文档站原生的搜索框和「官网」入口搬到上部门户 Header 的右侧（Header 的
// aside 插槽），Rspress 原生 Search 组件原样使用，交互和样式都不变；
// 第二层原生导航栏里的搜索按钮和 nav 中的官网链接则一并隐藏/移除。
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
    <OriginalLayout
      beforeNav={<Header aside={<HeaderSearch />} />}
      beforeSidebar={<DocSwitcher />}
      navTitle={<ProjectTitle />}
      bottom={__DOCS_PROJECT__ === "halo" ? <FooterColumns /> : undefined}
    />
  );
}
