import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  pathnameToRouteService,
  removeBase,
  useLocation,
} from "@rspress/core/runtime";
import projects from "../projects.json";
import { Link } from "./Link";
import "./doc-switcher.css";

// 产品清单唯一来源是 projects.json。只保留有本站文档的产品（href 为站内路径）；
// 外链产品没有文档站，不参与切换。
const docsProjects = projects.filter((item) => item.href.startsWith("/"));

type MenuKind = "project" | "version";

interface MenuPosition {
  top: number;
  left?: number;
  right?: number;
}

export function DocSwitcher() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState<MenuKind | null>(null);
  const [position, setPosition] = useState<MenuPosition | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const projectTriggerRef = useRef<HTMLButtonElement>(null);
  const versionTriggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(null);
    setPosition(null);
  }, []);

  // 所有 hooks 无条件先执行：非文档页（产品匹配不到）时提前 return 也不会
  // 造成 hooks 数量变化，避免 React 抛 "Rendered fewer hooks than expected"。
  // pathname 变化时关闭，切完产品/版本菜单不残留。
  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!open) return undefined;

    // 外部点击用 click（冒泡）而不是 pointerdown：portal 菜单项若在
    // pointerdown 阶段被卸载，<a> 在指针抬起前消失，浏览器不再派发 click，
    // 导航会被静默吞掉。菜单 portal 到 body，不在触发按钮子树内，故按 class
    // 判定菜单内部。
    const onClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (target instanceof Element && target.closest(".doc-switcher-menu"))
        return;
      if (rootRef.current?.contains(target)) return;
      close();
    };
    // 侧栏是 overflow:auto 的滚动容器，菜单 fixed 定位需跟随滚动状态关闭。
    const onScroll = () => close();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const trigger =
        open === "project"
          ? projectTriggerRef.current
          : versionTriggerRef.current;
      close();
      trigger?.focus();
    };
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { capture: true });
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll, { capture: true });
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // 当前产品由构建期注入的 __DOCS_PROJECT__ 决定，不从 URL 猜。
  const project = docsProjects.find((item) => item.id === __DOCS_PROJECT__);
  if (!project) return null;

  const versions = project.versions;
  const defaultVersion = versions[0];
  // 每个产品独立构建，base 为 /<id>/；removeBase 后的第一段就是版本段
  // （默认版本不带版本段，此时第一段是页面路径）。等于默认版本或无匹配都算默认。
  const segments = removeBase(pathname).split("/").filter(Boolean);
  const first = segments[0];
  const explicitVersion = first && versions.includes(first);
  const activeVersion = explicitVersion ? first : defaultVersion;
  // 页面在版本内的路径：显式版本段要去掉，默认版本原样保留。
  const pageSegments = explicitVersion ? segments.slice(1) : segments;

  // href 传根相对路径（相对 base），如 /v1/installation/x。./Link 会加 base
  // 前缀；pathnameToRouteService 校验的是去掉 base 后的路由。
  const versionHref = (version: string) => {
    const prefix = version === defaultVersion ? "" : `/${version}`;
    const href = `${prefix}/${pageSegments.join("/")}`;
    const route = pathnameToRouteService(href);
    // 目标路由不存在（含 catch-all 动态路由）时回该版本首页。
    if (!route || route.path.includes("*")) return `${prefix}/`;
    return href;
  };

  const toggle = (kind: MenuKind) => {
    if (open === kind) return close();
    const trigger =
      kind === "project"
        ? projectTriggerRef.current
        : versionTriggerRef.current;
    if (!trigger) return;
    // 打开时用触发按钮的 getBoundingClientRect() 测量，菜单 fixed 到 body：
    // 产品菜单左对齐，版本菜单右对齐（向左展开，避免越出窄侧栏）。
    const rect = trigger.getBoundingClientRect();
    setPosition(
      kind === "project"
        ? { top: rect.bottom + 6, left: rect.left }
        : { top: rect.bottom + 6, right: window.innerWidth - rect.right },
    );
    setOpen(kind);
  };

  const caret = (kind: MenuKind) => (
    <svg
      className="doc-switcher__caret"
      data-open={open === kind}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const menu = (kind: MenuKind, children: React.ReactNode) =>
    open === kind &&
    position &&
    createPortal(
      <div
        className={`doc-switcher-menu doc-switcher-menu--${kind}`}
        style={{
          top: position.top,
          ...(position.left !== undefined
            ? { left: Math.max(8, position.left) }
            : { right: Math.max(8, position.right ?? 0) }),
          maxWidth: "calc(100vw - 16px)",
        }}
        role="menu"
      >
        {children}
      </div>,
      document.body,
    );

  const itemClass = (active: boolean) =>
    active
      ? "doc-switcher-menu__item doc-switcher-menu__item--active"
      : "doc-switcher-menu__item";

  return (
    <div className="doc-switcher" ref={rootRef}>
      <button
        ref={projectTriggerRef}
        type="button"
        className="doc-switcher__project"
        aria-haspopup="true"
        aria-expanded={open === "project"}
        aria-label={project.name}
        title={project.name}
        onClick={() => toggle("project")}
      >
        <img
          className="doc-switcher__logo"
          src={`/img/logo/${project.logo}`}
          alt=""
        />
        <span className="doc-switcher__label">{project.name}</span>
        {caret("project")}
      </button>
      <span className="doc-switcher__divider" aria-hidden="true" />
      {versions.length === 1 ? (
        <span className="doc-switcher__version-static">{defaultVersion}</span>
      ) : (
        <button
          ref={versionTriggerRef}
          type="button"
          className="doc-switcher__version"
          aria-haspopup="true"
          aria-expanded={open === "version"}
          aria-label="选择版本"
          onClick={() => toggle("version")}
        >
          <span className="doc-switcher__label">{activeVersion}</span>
          {caret("version")}
        </button>
      )}
      {menu(
        "project",
        docsProjects.map((item) => (
          <a
            key={item.id}
            // 跨产品是整页跳转：用原生 <a>，Rspress Link 会错误加上当前 base 前缀。
            href={item.href}
            className={itemClass(item.id === project.id)}
            aria-current={item.id === project.id ? "true" : undefined}
            onClick={close}
          >
            <img
              className="doc-switcher-menu__logo"
              src={`/img/logo/${item.logo}`}
              alt=""
            />
            {item.name}
          </a>
        )),
      )}
      {menu(
        "version",
        versions.map((version) => (
          <Link
            key={version}
            href={versionHref(version)}
            className={itemClass(version === activeVersion)}
            aria-current={version === activeVersion ? "true" : undefined}
            onClick={close}
          >
            {version}
          </Link>
        )),
      )}
    </div>
  );
}
