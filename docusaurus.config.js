// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';
import {GlobExcludeDefault} from '@docusaurus/utils';

/** @type {import('@docusaurus/types').Config} */
// 站点标题按语言区分：构建 zh-Hans 时显示中文，构建 en 时显示英文
const currentLocale = process.env.DOCUSAURUS_CURRENT_LOCALE || 'zh-Hans';
// 轻量模式仅作用于本地开发，生产构建始终包含完整文档。
const isLiteDev = process.env.NODE_ENV === 'development' && process.env.DOCS_DEV_LITE === '1';
const config = {
  title: currentLocale === 'en' ? 'Docs Center' : '飞致云文档中心',
  tagline: currentLocale === 'en' ? 'Multiple product docs, one site, global search' : '多个产品文档，一个站点，全局搜索',

  // favicon 用 headTags 绝对路径提供(避免 Docusaurus 在英文站 /en/ 下自动加 /en 前缀导致 404)
  headTags: [
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/x-icon', href: '/img/favicon.ico'}},
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', href: '/img/favicon.png', sizes: '180x180'}},
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/png', href: '/img/favicon.png', sizes: '32x32'}},
    // 简单的无埋点浏览追踪: Google Analytics 4 (gtag)
    {tagName: 'script', attributes: {async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-PRP2HJ49K6'}},
    {
      tagName: 'script',
      attributes: {}, // 校验要求 headTags 每项必有 attributes(内联脚本可空缺)
      innerHTML: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-PRP2HJ49K6');
      `,
    },
  ],

  future: { v4: true },

  // 各产品图片自包含: 图片放在各自产品目录的 static/ 里, 统一平铺映射到 /（URL 保持 /img/<ns>/...）
  // 注意: 'static'(门户自身, favicon/social-card/undraw)必须放在第一位, 避免同路径被产品目录覆盖。
  // 1Panel / SQLBot / JumpServer / DataEase / MaxKB / Cordys 已按自包含架构迁移。
  staticDirectories: [
    'static',
    '1panel-docs/static',
    '1panel_versioned_docs/version-v1/static',
    'sqlbot-docs/static',
    'jumpserver-docs/static',
    'jumpserver_versioned_docs/version-v3/static',
    'dataease-docs/static',
    'dataease_versioned_docs/version-v2/static',
    'maxkb-docs/static',
    'maxkb_versioned_docs/version-v1/static',
    'maxkb_versioned_docs/version-v2/static',
    'cordys-docs/static',
    'ai-gateway-docs/static',
    'halo-docs/static',
    'metersphere-docs/static',
    'metersphere_versioned_docs/version-v2/static',
  ],

  // 客户端模块: 路由更新时给 <html data-docs-product> 打上当前产品标记,
  // 供 custom.css 按产品定制文档页样式(见 src/clientModules/docsProduct.js)。
  // navbarGaps: 注入导航栏左右两侧的空白遮挡元素(见 src/clientModules/navbarGaps.js)。
  // maxkbEmbed: 全站注入 MaxKB 智能小助手浮窗(见 src/clientModules/maxkbEmbed.js)。
  clientModules: [
    './src/clientModules/docsProduct.js',
    './src/clientModules/navbarGaps.js',
    './src/clientModules/maxkbEmbed.js',
  ],

  url: 'https://docs.fit2cloud.com',
  baseUrl: '/',

  organizationName: 'demo',
  projectName: 'doc-portal-demo',

  onBrokenLinks: 'warn',

  // 原 1Panel 文档有 8 张引用了但仓库缺失的图(死链), 忽略避免构建失败
  markdown: {
    hooks: {
      onBrokenMarkdownImages: 'ignore',
    },
  },

  // 中英文双语站点
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      'zh-Hans': {label: '简体中文'},
      en: {label: 'English'},
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: 'docs',
          // 门户自己的说明文档
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  // 产品文档实例：最多产品的文档均按 MkDocs 迁移，schema 统一
  plugins: [
    // 首页即时搜索的文档元数据索引(见 plugins/home-search-index.js)
    './plugins/home-search-index.js',
    // 1Panel 官方文档(从 MkDocs 迁移), 支持 v1/v2 版本切换
    [
      '@docusaurus/plugin-content-docs',
      {
        id: '1panel',
        path: '1panel-docs',
        routeBasePath: '1panel',
        sidebarPath: '1panel-docs/sidebars.js',
        // 版本化: current(1panel-docs) = v2, 历史版本 v1
        lastVersion: 'current',
        versions: {
          current: { label: 'v2', badge: false, banner: 'none' },
          v1: { label: 'v1', badge: false, banner: 'none' },
        },
      },
    ],
    // SQLBot 官方文档(从 MkDocs 迁移), namespace=sqlbot
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'sqlbot',
        path: 'sqlbot-docs',
        routeBasePath: 'sqlbot',
        sidebarPath: 'sqlbot-docs/sidebars.js',
        // 版本化: current = v1, 暂无历史版本(后续出新版用 docs:version:sqlbot v1 快照)
        lastVersion: 'current',
        versions: {
          current: { label: 'v1', badge: false, banner: 'none' },
        },
      },
    ],
    // JumpServer 官方文档(从 MkDocs 迁移), 支持 v3.0/v4.0 版本切换
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'jumpserver',
        path: 'jumpserver-docs',
        routeBasePath: 'jumpserver',
        sidebarPath: 'jumpserver-docs/sidebars.js',
        // 排除工作区记忆目录(.workbuddy 里的 md 不是文档, 会被当 MDX 编译报错)
        exclude: [...GlobExcludeDefault, '**/.workbuddy/**'],
        // 版本化: current(jumpserver-docs) = v4.0, 历史版本 v3.0
        lastVersion: 'current',
        versions: {
          current: { label: 'v5.0', badge: false, banner: 'none' },
          v4: { label: 'v4.0', badge: false, banner: 'none' },
          v3: { label: 'v3.0', badge: false, banner: 'none' },
        },
      },
    ],
    // DataEase 官方文档(从 MkDocs v3 迁移), namespace=dataease
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'dataease',
        path: 'dataease-docs',
        routeBasePath: 'dataease',
        sidebarPath: 'dataease-docs/sidebars.js',
        // 版本化: current(dataease-docs) = v3, 历史版本 v2
        lastVersion: 'current',
        versions: {
          current: { label: 'v3', badge: false, banner: 'none' },
          v2: { label: 'v2', badge: false, banner: 'none' },
        },
      },
    ],
    // MaxKB 官方文档(从 MkDocs 迁移), namespace=maxkb；提示框主色复用 1Panel(:::note 蓝边)
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'maxkb',
        path: 'maxkb-docs',
        routeBasePath: 'maxkb',
        sidebarPath: 'maxkb-docs/sidebars.js',
        // 版本化: current(maxkb-docs) = v3, 历史版本 v2 / v1（与 DataEase v3 / JumpServer v5.0 同结构）
        lastVersion: 'current',
        versions: {
          current: { label: 'v3', badge: false, banner: 'none' },
          v2: { label: 'v2', badge: false, banner: 'none' },
          v1: { label: 'v1', badge: false, banner: 'none' },
        },
      },
    ],
    // Cordys CRM 官方文档(从 MkDocs 迁移), namespace=cordys；提示框主色复用 1Panel(:::note 蓝边)
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'cordys',
        path: 'cordys-docs',
        routeBasePath: 'cordys',
        sidebarPath: 'cordys-docs/sidebars.js',
        // 版本化: current = v1, 暂无历史版本(后续出新版用 docs:version:cordys v1 快照)
        lastVersion: 'current',
        versions: {
          current: { label: 'v1', badge: false, banner: 'none' },
        },
      },
    ],
    // AI 分类：AI 网关(独立产品文档)
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'ai-gateway',
        path: 'ai-gateway-docs',
        routeBasePath: 'ai-gateway',
        sidebarPath: 'ai-gateway-docs/sidebars.js',
        // 版本化: current = v1, 暂无历史版本(若不声明 versions, Docusaurus 默认
        // 当前版本名为 "current"/标签 "next", 侧栏版本控件会显示 next)。
        // 统一声明为 v1, 与 SQLBot/Cordys 等单版本产品一致。
        lastVersion: 'current',
        versions: {
          current: { label: 'v1', badge: false, banner: 'none' },
        },
      },
    ],
    // Halo 官方文档(从 halo-dev/docs 的 Rspress 迁移), namespace=halo
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'halo',
        path: 'halo-docs',
        routeBasePath: 'halo',
        sidebarPath: 'halo-docs/sidebars.js',
        // Rspress 的 `_` 前缀片段(_XxxVo.md / _docker-*.md)作为 MDX 组件被父页 import,
        // 不应独立成路由, 用 Docusaurus 默认 exclude 排除即可。
        exclude: [
          '**/_*.{js,jsx,ts,tsx,md,mdx}',
          '**/_*/**',
          '**/*.test.{js,jsx,ts,tsx}',
          '**/__tests__/**',
        ],
        // 版本化: current = v2, 暂无历史版本(同 SQLBot/Cordys)
        lastVersion: 'current',
        versions: {
          current: { label: 'v2', badge: false, banner: 'none' },
        },
      },
    ],
    // MeterSphere 官方文档(从 MkDocs 的 metersphere/docs v3.x 分支迁移), namespace=metersphere
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'metersphere',
        path: 'metersphere-docs',
        routeBasePath: 'metersphere',
        sidebarPath: 'metersphere-docs/sidebars.js',
        // 版本化: current(metersphere-docs) = v3, 历史版本 v2
        // （v2 快照在 metersphere_versioned_docs/version-v2，侧栏在 metersphere_versioned_sidebars）
        lastVersion: 'current',
        versions: {
          current: { label: 'v3', badge: false, banner: 'none' },
          v2: { label: 'v2', badge: false, banner: 'none' },
        },
      },
    ],
  ],

  // 本地全文搜索（支持中文分词）
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['zh', 'en'],
        indexBlog: false,
        indexPages: true,
        searchResultLimits: 8,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      // 站点只保留浅色模式: 禁用颜色模式切换, 也不再跟随系统偏好(深色模式已移除)
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      // 侧边栏分类展开策略:
      // - autoCollapseCategories: 原为 true(手风琴效果, 展开某分类时自动收起同级其他分类)。
      //   现已配合 src/theme/DocSidebarItems 改为「一级+二级默认全展开」, 若继续保留 true,
      //   用户一点某个一级分类就会把其他一级全收起, 与「进来就看到完整结构」的初衷冲突,
      //   故置为 false(各分类互相独立, 收起一个不影响其他)。
      //   想恢复手风琴效果, 把下面改回 true 即可。
      // - collapsed / collapsible 的改写统一在 src/theme/DocSidebarItems/index.js 里做,
      //   这里不再逐个 sidebars.js 配置(那样对 v1 的 versioned JSON 和未来新增分类无效)。
      docs: {
        sidebar: {
          autoCollapseCategories: false, // 各分类互相独立: 展开一个不会自动收起别的(避免手风琴)
        },
      },
      // 右侧页内目录(TOC)显示到 h4, 使 "1.3.1 / 2.1.1" 等三级标题也能展示
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
      navbar: {
        // 左上角 logo: 文档中心 logo(相对路径, 相对 baseUrl /img/...)。
        // 对齐 Figma 首页设计稿: 使用小号深蓝黑字 "FIT2CLOUD 飞致云" 横幅(无"文档中心"字样),
        // 由 Figma 设计稿导航 logo 节点(492:10074)导出为透明 PNG(fit2cloud-logo.png)。
        // 亮/暗主题统一用同一张(暗色下 navbar 仍为白色悬浮卡, 深蓝 logo 清晰可见)。
        // title 留空: 只显示 logo, 不显示文字(若省略 title, Docusaurus 会用站点标题作为文字)
        // 现改为带 "| 文档中心" 的完整横幅 FIT2CLOUD 飞致云 文档中心-01.png
        title: '',
        logo: {
          src: 'img/FIT2CLOUD 飞致云 文档中心-01.png',
          alt: 'FIT2CLOUD 飞致云 文档中心',
        },
        items: [
          {to: '/', label: '首页', position: 'left'},
          {
            // 产品文档: 仿 fit2cloud 官网顶部菜单, 每个产品带 logo 小图标 + 产品名 + 描述。
            // 实现: src/theme/NavbarItem/ProductDocs.js (产品/文档链接/图标集中维护在该组件 PRODUCTS 表)。
            // logo 图片在 static/img/logo/ 下, 亮/暗主题统一用彩色版。
            // 站内文档用 <Link> 同站跳转, 独立文档站用 <a target="_blank"> 外链。
            type: 'custom-ProductDocs',
            position: 'left',
          },
          {
            // 一体机: 仿 fit2cloud 官网顶部「一体机」菜单(4 项, 均跳官网外链)。
            // 产品/链接/图标集中维护在 src/theme/NavbarItem/Appliance.js 的 APPLIANCES 表。
            // 注意: 该组件是 src/theme 下的新文件, @theme/* 别名表在 dev server 启动时生成,
            //       新增文件后需重启 docusaurus start 才会生效(生产构建不受影响)。
            type: 'custom-Appliance',
            position: 'left',
          },
          // 如何购买: 对齐官网顶部同名入口(官网该处为平级普通链接, 非下拉菜单)。
          {href: 'https://www.fit2cloud.com/purchase/index.html', label: '如何购买', position: 'left'},
          // 以下官网/论坛/培训认证/关于我们/合作伙伴 对齐 Figma 设计稿: 全部放在左侧(logo 之后),
          // 与"首页/产品文档"同一行, 右侧只留 搜索 + 中英文切换。
          // 版本切换已移入文档页左侧「文档选择」一体盒子(见 src/theme/DocsSwitcher)。
          // 外部链接一律用 href(不用 to), NavbarNavLink 会自动加
          // target="_blank" + rel="noopener noreferrer" + 外链小图标
          {href: 'https://bbs.fit2cloud.com/', label: '论坛', position: 'left'},
          {href: 'https://edu.fit2cloud.com/', label: '培训认证', position: 'left'},
          {href: 'https://www.fit2cloud.com/about/index.html', label: '关于我们', position: 'left'},
          // {href: 'https://www.fit2cloud.com/partners/index.html', label: '合作伙伴', position: 'left'},
          {
            // 右上角即时搜索: 复用首页 HomeSearch 的搜索逻辑与结果面板
            // (src/theme/NavbarItem/HomeNavbarSearch.js)。
            // 注意: Navbar/Content 已去掉 easyops SearchBar 兜底, 避免双搜索框。
            type: 'custom-HomeNavbarSearch',
            position: 'right',
          },
        ],
      },
      footer: {
        // 对齐 Figma 首页设计稿: 浅色页脚(style light), 样式细节见 custom.css 的 footer 段。
        // 设计稿三列为 快速浏览/联系我们/资料下载; 链接数据沿用项目维护的真实地址。
        style: 'light',
        links: [
          {
            title: '快速浏览',
            items: [
              {label: '飞致云开源社区', to: 'https://community.fit2cloud.com/'},
              {label: '培训认证中心', to: 'https://edu.fit2cloud.com/'},
              {label: '案例中心', to: 'https://www.fit2cloud.com/customers/index.html'},
              {label: '如何购买', to: 'https://www.fit2cloud.com/purchase/index.html'},
              {label: '官方应用商店', to: 'https://apps.fit2cloud.com/'},
            ],
          },
          {
            title: '联系我们',
            items: [
              {label: 'support@fit2cloud.com', to: 'mailto:support@fit2cloud.com'},
              {label: '400-052-0755', to: 'tel:400-052-0755'},
              {label: '客户支持门户', to: 'https://support.fit2cloud.com/'},
              {label: '产品预约演示', to: 'https://jsj.top/f/UFPJsq'},
              {label: '申请成为合作伙伴', to: 'https://jsj.top/f/vKGHRP'},
            ],
          },
          {
            title: '资料下载',
            // 产品标识供 Footer/Links 在渲染时排序，支持修改共用顺序后热更新。
            items: [
              {'data-product-id': '1panel', label: '1Panel 产品资料下载', to: 'https://fit2cloud.com/1panel/download/introduce-1panel_2026.pdf'},
              {'data-product-id': 'jumpserver', label: 'JumpServer 产品资料下载', to: 'https://fit2cloud.com/jumpserver/documents/introduce-jumpserver_2026.pdf'},
              {'data-product-id': 'maxkb', label: 'MaxKB 产品资料下载', to: 'https://fit2cloud.com/maxkb/download/introduce-maxkb_2026.pdf'},
              {'data-product-id': 'dataease', label: 'DataEase 产品资料下载', to: 'https://fit2cloud.com/dataease/download/introduce-dataease_2026.pdf'},
              {'data-product-id': 'cordys', label: 'Cordys 产品资料下载', to: 'https://fit2cloud.com/cordys/download/introduce-cordys_2026.pdf'},
            ],
          },
        ],
        // 注意: copyright 是 dangerouslySetInnerHTML 直接渲染的(见 theme-classic
        // Footer/Copyright), 不走 i18n —— i18n/*/footer.json 里的 copyright 条目是
        // write-translations 的历史残留, 改这里才生效。
        // 外层容器已带 text--center, 所以三行天然居中。
        // 给 <a> 加 footer__link-item 是为了复用 custom.css 里那条白色半透明样式,
        // 否则裸 <a> 在 dark footer 上会走全局链接色、对比度不对。
        copyright: `<a class="footer__link-item" href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">浙ICP备14038283号</a>
        2014-${new Date().getFullYear()} 版权所有©杭州飞致云信息科技有限公司
        <br>
        <a class="footer__link-item" href="https://fit2cloud.com/legal/privacy-policy.html" target="_blank" rel="noopener noreferrer">隐私政策</a>
        <span class="footer__link-separator">|</span>
        <a class="footer__link-item" href="https://fit2cloud.com/legal/licenses.html" target="_blank" rel="noopener noreferrer">社区软件许可协议</a>`,
      },
      prism: {
        theme: prismThemes.github,
      },
    }),
};

if (isLiteDev) {
  config.staticDirectories = config.staticDirectories.filter(
    (directory) => !directory.includes('_versioned_docs/'),
  );
  config.plugins = config.plugins.map((plugin) =>
    Array.isArray(plugin) && plugin[0] === '@docusaurus/plugin-content-docs'
      ? [plugin[0], {...plugin[1], onlyIncludeVersions: ['current']}]
      : plugin,
  );
  config.plugins.push(function lightweightDevTools() {
    return {
      name: 'lightweight-dev-tools',
      // 保留热更新，省略浏览器调试用的 JS 源码映射。
      configureWebpack() {
        return {devtool: false};
      },
    };
  });
}

export default config;
