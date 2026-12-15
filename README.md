# 飞致云文档中心

使用 Rspress 2 构建 [docs.fit2cloud.com](https://docs.fit2cloud.com/)，集中维护飞致云所有产品的文档。每个产品独立构建，最终合并为一个静态站点。

## 本地开发

需要 Node.js 24 和 pnpm 12.4.2。

```bash
pnpm install
pnpm dev            # 启动统一开发服务器，默认 http://localhost:3000/
pnpm build          # 全量构建到 build/
pnpm preview        # 预览构建产物，默认 http://localhost:4173/
```

只开发单个产品时，加上 `--project <id>`：

```bash
pnpm dev --project halo       # 只启动 Halo 开发服务器
pnpm build --project 1panel   # 只构建 1Panel
```

提交前运行 `pnpm check:ci` 和 `pnpm typecheck`；构建后可运行 `pnpm verify:build` 检查本地链接和图片。

## 目录

- `content/<产品>/<版本>/<语言>/`：各产品文档正文。
- `content/<产品>/sidebars.json`、`titles.json`：侧栏结构和标题；图片放在 `content/<产品>/public/`。
- `portal/projects.json`：产品注册表，包含入口、版本、语言、logo 等信息。
- `portal/pages/`、`portal/shared/`、`portal/docs-theme/`：门户页面、公共 header 和文档主题。
- `scripts/`：构建、开发和校验脚本。
- `build/`：构建产物，不要手改。

新增产品或版本时，先在 `portal/projects.json` 中登记，再补上对应的内容目录和侧栏配置。

更多目录约定、图片路径和验证要求见 [AGENTS.md](./AGENTS.md)。
