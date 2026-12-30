# 墨阅（Moyue）官网

基于 Astro 构建的静态双语官网（简体中文 `/` 与英文 `/en/`），面向 Cloudflare Pages 静态部署。

## 本地运行

```bash
bun install
bun run dev
```

## 静态构建

```bash
bun run build
```

构建产物输出至 `dist/`，附带 `public/_headers` 静态缓存策略。构建时会自动读取 GitHub Releases 最新版本作为静态默认值（离线或受限时回退至内置版本），浏览器打开后也会静默检查并同步最新 APK 链接。

## Cloudflare Pages 配置

- Root directory: `moyue_website`（或单独推送本目录至独立仓库后留空）
- Build command: `bun run build`（或 `npm run build`）
- Build output directory: `dist`

## 后续替换新版真机截图

新截图可放入 `public/assets/screenshots/`，并在 `src/data/screenshots.ts` 中登记。
