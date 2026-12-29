# AGENTS.md — 仓库维护守则（Cupertino Craft v5.1 · Universal Codex × Apple Fusion）

本仓库托管 **Cupertino Craft v5.1 通用前端设计基底 Skill（`cupertino-craft/`）** 与 **公开产品介绍网站及交互手感体验馆（`src/`）**。

## 核心红线
1. **单点真相**：`cupertino-craft/` 下 23 份自动导出文件严禁手改（仅 `LICENSE` 为静态文件）；必须修改 `src/data/skillFiles.ts` 后运行 `npm run export:skill`（脚本会自动清理旧目录残留）。
2. **两层材质与变量解耦**：`src/` 组件严禁硬编码颜色，全部消费 `var(--cx-*)`；正文、表格、代码与 Diff 等内容层 100% 不透明，仅导航浮栏、弹层、下拉菜单、术语解析卡与 HUD 允许 `.cx-chrome-glass` 且必须保留 `prefers-reduced-transparency` / `prefers-reduced-motion` 降级。
3. **3 层人眼物理动效**：微触感 160ms / 浮层涌现 240ms / 阅读揭示 380ms，仅动 GPU 合成属性（`transform / opacity`），禁止 `transition-all` 与 `>= 600ms` 拖沓动画。
4. **原生与小众控件全接管（禁裸 `<select>`）**：严禁直接裸用原生 `<select>`（`CX13` 自动拦截），必须使用自定义微玻璃 Listbox 组件（`CraftSelect`）；同步保持全局无箭头滚动条、`color-scheme`、`::selection`、`:-webkit-autofill`、开关/勾选/单选/滑块等全覆盖样式与 `templates/controls.css` 同源。
5. **审计与对比度同源**：修改 CX01–CX13 规则或语义色值时，同步维护 `src/data/skillFiles.ts`（`audit-ui.mjs` / `contrast.mjs` / `tokens.css` / `controls.css`）、`src/index.css` 与 `src/utils/uiAuditor.ts`。
6. **交付前必过 6 道门禁**：执行 `npm run check`（`export:skill -> verify:skill -> contrast:check -> audit:self -> lint -> build`）直至全绿。

## 常用命令
```bash
npm run dev             # 启动本地产品介绍网站（http://localhost:3000）
npm run export:skill    # 重新导出 cupertino-craft/ 并自动清理历史残留文件
npm run verify:skill    # 校验 Frontmatter、引用路径与 3 件套 CSS 模板完整性
npm run contrast:check  # 实算 light / dark / oled 全套 33 组 WCAG 2.1 对比度
npm run audit:self      # 使用 audit-ui.mjs --strict 自检 src/ 源码（CX01–CX12）
npm run check           # 一键全检 6 道门禁
```

## 深入源码指针
| 路径 | 职责 |
| :--- | :--- |
| `src/data/skillFiles.ts` | Skill 宪法、8 份手册、4 件套 CSS 地基、`audit-ui.mjs` 与 `contrast.mjs` 单点真相 |
| `src/components/CraftSelect.tsx` | 替代裸原生 `<select>` 的微玻璃无障碍下拉菜单参考实现 |
| `src/data/glossaryData.ts` | 官网虚线下划线交互术语解析词典（白话解释 × 专业术语） |
| `src/utils/uiAuditor.ts` | 与 CLI 100% 同源的前端实时 CX01–CX12 审计与 WCAG 2.1 对比度计算引擎 |
| `scripts/verify-skill.mjs` | Skill Frontmatter、引用路径与模板完整性校验门禁 |
| `cupertino-craft/SKILL.md` | 导出的 Skill 总入口宪法与 4 类通用项目路由 |
