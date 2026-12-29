---
name: cupertino-craft
description: >
  Universal Codex × Apple Fusion frontend design skill (v5.1) for bootstrapping
  robust, modern, human-friendly web and desktop projects across 4 archetypes
  (productivity workbenches, product websites, dashboards, and content/form apps).
  Ships drop-in CSS foundations (tokens.css, motion.css, typography.css), Apple
  two-layer material discipline, human-eye spring motion, dual-persona HIG review,
  WCAG 2.1 contrast verification (scripts/contrast.mjs), and zero-dependency UI
  audit (scripts/audit-ui.mjs).
license: MIT
metadata:
  version: "5.1.0"
  architecture: "universal-codex-x-apple-fusion-foundation"
---

# Cupertino Craft v5.1 · Universal Codex × Apple Fusion Skill

本 Skill 是一套**可直接拿来快速搭建各类现代前端项目的通用基底架构与评审体系**，将 **OpenAI Codex 的清晰效率骨架** 与 **Apple HIG 的空间层次、人眼适配物理动效、舒适中英排版及严谨评审标准** 有机融合。

> **核心理念**：界面要让正常人看着舒服、用着顺手。用纯净画布承载内容，用克制轻玻璃服务浮层，用符合人眼节奏的弹簧微动效提供跟手感，用实算数字守住无障碍与鲁棒性底线。

---

## 0. 开新项目的 4 类通用基底路由

| 项目类型 | 默认结构骨架 | 优先加载手册 |
| :--- | :--- | :--- |
| **效率工具 / AI 工作台** | 柔灰无界侧栏 + 悬浮圆角画布 + 双层输入底座 + 可折叠审阅栏 | `reference/01-fusion-philosophy-and-layout.md`, `reference/02-dual-composer-and-hero.md` |
| **产品官网 / 展示页** | 置顶微玻璃导航 + 大呼吸感 Hero + 嵌入式活组件展台 + 清晰分节 | `reference/01-fusion-philosophy-and-layout.md`, `reference/08-motion-typography-and-robustness.md` |
| **数据看板 / 后台管理** | 弹性栅格指标卡 + 等宽 `tabular-nums` 表格 + 零弹窗即时撤销 | `reference/03-diff-review-and-worktree.md`, `reference/08-motion-typography-and-robustness.md` |
| **阅读文档 / 表单设置** | `60–68ch` 最佳阅读行宽 + 舒适热区（桌面 ≥ 36px / 移动 ≥ 44px） | `reference/04-apple-materials-and-accessibility.md`, `reference/08-motion-typography-and-robustness.md` |

---

## 1. 四件套开箱即用 CSS 地基 + 五条绝对红线

起新项目直接拷贝 `templates/tokens.css`、`templates/motion.css`、`templates/typography.css` 与 `templates/controls.css`，并严守：

1. **两层材质铁律**：对话、文档、表格、代码等内容层 **100% 不透明**；仅导航浮栏、弹层、下拉菜单、术语卡、HUD 提示使用 `.cx-chrome-glass`，且强制配 `prefers-reduced-transparency` 实色回退（`CX08 / CX12`）。
2. **人眼适配 3 层动效**：微触感 `160ms` · 浮层涌现 `240ms` · 阅读揭示 `380ms`，仅动 `transform / opacity`，禁 `transition-all` 与 `>= 600ms` 拖沓动画，强制配 `prefers-reduced-motion`（`CX06 / CX11`）。
3. **原生与小众控件全接管（拒绝廉价破功）**：**严禁直接裸用原生 `<select>`（`CX13`）**，必须采用带弹簧涌现、防溢边定位与完整键盘无障碍的自定义 `.cx-chrome-glass` Listbox；同时通过 `templates/controls.css` 全局接管滚动条、`color-scheme`、`::selection`、`:-webkit-autofill`、开关/勾选/单选/滑块等全部边缘原生样式。
4. **语义变量与对比度数字底线**：全量消费 `var(--cx-*)`（`CX04`），通过 `scripts/contrast.mjs` 实算亮/暗/OLED 33 组色对（主文 ≥ 7.0:1，次文与信号色 ≥ 4.5:1）。
5. **鲁棒性底线**：所有异步/边界场景必须补全加载骨架、空状态、可恢复错误态、长文本截断（`min-w-0`）、IME 组合输入防误提交与无阻塞撤销（`CX07 / CX09`）。

---

## 2. 双模态 7 条指令（`/craft`，兼容 `/codex *`）

完整剧本见 `commands/playbooks.md`：

| 指令 | 阶段 | 核心目标 | 按需加载手册 |
| :--- | :--- | :--- | :--- |
| `/craft init` | 定地基 | 确定场景骨架、专属签名元素，注入三件套 CSS 地基并核验对比度 | `reference/01-fusion-philosophy-and-layout.md`, `templates/tokens.css` |
| `/craft layout` | 搭结构 | 搭建悬浮实色画布、响应式退化与舒适中英排版行宽 | `reference/01-fusion-philosophy-and-layout.md`, `reference/08-motion-typography-and-robustness.md` |
| `/craft composer` | 调手感 | 落地双层悬浮输入底座、弹性滑块、术语解析弹窗与 3 层物理动效 | `reference/02-dual-composer-and-hero.md`, `templates/motion.css` |
| `/craft diff` | 强审阅 | 搭建高对比 Diff / 数据审阅、行级批注与零弹窗顶部 HUD 撤销 | `reference/03-diff-review-and-worktree.md` |
| `/craft pack` | 换皮肤 | 挂载 4 套 Layer 1 热插拔美化包、小众控件覆盖与跨端词汇转译 | `reference/06-polish-pack-and-cross-platform.md`, `templates/typography.css`, `templates/controls.css` |
| `/craft review` | 做评审 | 启动双人格评审（HIG 规范审查官 + 工作室设计总监）与 5 维透镜 | `reference/05-dual-persona-review-and-lens.md`, `reference/04-apple-materials-and-accessibility.md` |
| `/craft audit` | 过体检 | 运行 `scripts/contrast.mjs` + `scripts/audit-ui.mjs --strict` 直至全绿 | `scripts/audit-ui.mjs`, `scripts/contrast.mjs`, `reference/07-deterministic-audit-and-contrast.md` |

---

## 3. 确定性交付门禁（全绿方可交付）

```bash
node scripts/contrast.mjs templates/tokens.css
node scripts/audit-ui.mjs src --strict
```
