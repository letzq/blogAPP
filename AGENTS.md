# Repository Guidelines

## Project Structure & Module Organization
This repository is a Uni-app Vue 3 application for a personal blog. Core entry files are `main.js`, `App.vue`, `pages.json`, `manifest.json`, and `uni.scss`. Page views live under `pages/`; the current routed page is [`pages/index/index.vue`](E:\Blog\BlogAPP\pages\index\index.vue). Static assets belong in `static/`. Project notes and product prompts live in `docs/`. Treat `unpackage/` as generated build output and `.hbuilderx/` as local editor metadata; do not hand-edit either directory.

## Build, Test, and Development Commands
This project is currently structured for HBuilderX and standard Uni-app workflows rather than a local `package.json` script set.

- `HBuilderX -> 运行 -> 运行到浏览器 -> Chrome`: run the H5 build locally.
- `HBuilderX -> 运行 -> 运行到小程序模拟器`: test WeChat Mini Program behavior.
- `HBuilderX -> 发行 -> 网站-H5` or `App/小程序`: create release builds.

If CLI scripts are added later, document them here and keep them aligned with HBuilderX output.

## Coding Style & Naming Conventions
Use tabs in `.vue`, `.js`, and JSON-style config files to match the existing source. Prefer Vue 3 Composition API with `<script setup>` for pages and components. Keep page paths lowercase, for example `pages/article/detail.vue`; component names should use PascalCase, for example `ArticleCard.vue`. Centralize shared colors and spacing in `uni.scss` instead of scattering tokens across pages. Keep `pages.json` updated whenever a new page is introduced.

## Testing Guidelines
No automated test framework is configured in this folder yet. Until one is added, verify every change manually in both H5 and WeChat Mini Program targets, with emphasis on navigation, layout, and text rendering. When adding tests later, place them near the feature or under a top-level `tests/` directory and use names like `index.spec.js`.

## Commit & Pull Request Guidelines
Git history is not available in this workspace snapshot, so follow a clear conventional style: `feat: add article detail page`, `fix: correct home card spacing`. Keep commits focused on one change. PRs should include a short summary, affected pages or configs, manual test notes, and screenshots for UI updates across H5 or Mini Program when relevant.

## Contributor Notes
Prefer incremental changes over large restructures. Reuse the existing Uni-app configuration files, avoid editing generated output, and document any new runtime dependency or environment requirement in this guide and `docs/`.
