import {
  pathnameToRouteService,
  removeBase,
  useLang,
  useLocation,
  useSite,
  useVersion,
} from "@rspress/core/runtime";
import {
  Link as OriginalLink,
  type LinkProps,
} from "@rspress/core/theme-original";

// Rspress 2.0.23 drops the first segment for the active default-version link.
// Keep native navigation UI, but preserve paths and fall back for missing pages.
export function Link(props: LinkProps) {
  const { pathname } = useLocation();
  const { site } = useSite();
  const version = useVersion();
  const lang = useLang();

  // 1Panel 读取 h3 的全部文本，版本号必须以 v 开头。锚点的 # 由 CSS 显示。
  if (
    __DOCS_PROJECT__ === "1panel" &&
    props.className === "rp-header-anchor" &&
    props.href?.startsWith("#v") &&
    /^\/changelog(?:\.html|\/)?$/.test(removeBase(pathname))
  ) {
    return (
      <OriginalLink {...props} data-version-anchor>
        {null}
      </OriginalLink>
    );
  }

  const label = props["aria-label"] || props.children;
  const versionMenu =
    props.className === "rp-hover-group__item__link" ||
    props.className?.startsWith("rp-nav-screen-versions-group__item");
  let href = props.href;
  if (
    versionMenu &&
    typeof label === "string" &&
    site.multiVersion?.versions?.includes(label)
  ) {
    const parts = removeBase(pathname).split("/").filter(Boolean);
    if (version !== site.multiVersion.default) parts.shift();
    const prefix = label === site.multiVersion.default ? "" : `/${label}`;
    href = `${prefix}/${parts.join("/")}`;
    const route = pathnameToRouteService(href);
    if (!route || route.path.includes("*")) {
      href = `${prefix}/${lang === site.lang ? "" : `${lang}/`}`;
    }
  }
  return <OriginalLink {...props} href={href} />;
}
