# Cupertino Craft v5.1 · Universal Codex × Apple Fusion（All-in-One Prompt）

> 由 `src/data/skillFiles.ts` 自动聚合生成，包含总宪法、8 份融合与鲁棒性手册、7 条 `/craft` 指令剧本。

---

<!-- FILE: SKILL.md -->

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

---

<!-- FILE: AGENTS.md -->

# AGENTS.md — Cupertino Craft v5.1 (Universal Codex × Apple Fusion)

在新项目或已有仓库中执行 UI 搭建与评审时，遵守：

1. 先读 `SKILL.md` 锁定项目场景（工作台 / 官网 / 看板 / 阅读表单），按需加载 1–3 份 `reference/*.md`。
2. 直接复用 `templates/tokens.css`、`templates/motion.css`、`templates/typography.css` 三件套地基，全量消费 `var(--cx-*)`。
3. 严守两层材质铁律（内容层 100% 不透明，仅浮层用 `.cx-chrome-glass`）与 3 层人眼物理动效（160/240/380ms + 降级）。
4. 交付前必须通过双门禁：
   ```bash
   node scripts/contrast.mjs templates/tokens.css
   node scripts/audit-ui.mjs src --strict
   ```

---

<!-- FILE: GEMINI.md -->

# GEMINI.md — Cupertino Craft v5.1 (Universal Codex × Apple Fusion)

执行 UI 架构设计、通用项目基底搭建或界面评审时：
- 以 `SKILL.md` 为最高规范，按项目类型路由到对应骨架，复用 `tokens.css + motion.css + typography.css` 三件套地基。
- 面向用户的展示文案保持通俗、直白、耐看；专业名词优先采用虚线下划线 + 交互式解析弹窗渐进披露。
- 评审任务执行 `reference/05-dual-persona-review-and-lens.md` 的双人格 5 维透镜，修改后必跑 `contrast.mjs` 与 `audit-ui.mjs --strict`。

---

<!-- FILE: .cursorrules -->

# .cursorrules — Cupertino Craft v5.1 (Universal Codex × Apple Fusion)
- Follow SKILL.md: universal Codex × Apple fusion foundation with drop-in tokens.css, motion.css, and typography.css.
- Two-layer material rule: keep content layers 100% opaque; reserve .cx-chrome-glass strictly for functional chrome overlays with reduced-transparency fallbacks.
- Human-eye motion: use 3-tier GPU-composited spring curves (160ms micro, 240ms overlay, 380ms reveal); avoid transition-all and >= 600ms sluggish animations.
- Typography ergonomics: 6-level CJK+Latin type scale, 15.5px/1.72 comfortable body, 66ch reading measure, tabular-nums for metrics/code, and >= 36px/44px hit targets.
- Verify every semantic color pair with scripts/contrast.mjs and scan source with scripts/audit-ui.mjs src --strict.

---

<!-- FILE: reference/01-fusion-philosophy-and-layout.md -->

# 01 · Codex × Apple 融合哲学与通用空间骨架

## 1. 五大核心设计哲学

1. **纯净内容优先**：无论做效率工具、产品官网还是数据看板，内容永远是主角；界面退后一步，绝不用装饰渐变和碎卡片抢视线。
2. **悬浮实色层次（Inset Floating Canvas）**：用柔和中性浅灰底色（`#F5F5F7` / `#141416`）衬托圆角实色内容画布（`#FFFFFF` / `#1B1B1E`），靠 1px 发丝边线与空气感微阴影自然建立空间纵深。
3. **两层材质铁律**：正文、表格、代码、Diff 100% 不透明；只有置顶导航栏、弹层、术语解释卡、顶部 HUD 提示才用轻磨砂与 `1px` 顶部内高光。
4. **色彩克制配给与双字体秩序**：90% 空间保持高级中性灰阶，色彩只留给单一主焦点、暖橙风险提醒与增删/成功状态；正文用人文无衬线，数据与代码用等宽 `tabular-nums`。
5. **用数字而非形容词**：对比度、字阶、行宽、热区与动效时长全部有明确数值依据与自动化脚本兜底。

---

## 2. 4 类通用项目基底结构

- **效率工具 / AI 工作台**：顶部极简 Chrome + 248px 无界柔灰侧栏（底部滚动渐隐）+ 16px 圆角悬浮画布 + 可折叠审阅栏。
- **产品官网 / 展示页**：56px 悬浮微玻璃顶栏 + 高留白居中 Hero + 嵌入式活组件展台 + 1120px 精密内容栅格 + 极简页脚。
- **数据看板 / 后台系统**：左侧清爽分组导航 + 顶部指标条（`tabular-nums` 对齐）+ 实色圆角表格/图表面板 + 顶部 HUD 非阻塞反馈。
- **阅读文档 / 表单设置**：`60–68ch` 最佳阅读行宽 + 清晰章节目录 + 舒适表单热区（桌面 ≥ 36px / 移动 ≥ 44px）+ 渐进披露术语解析弹窗。

---

<!-- FILE: reference/02-dual-composer-and-hero.md -->

# 02 · 标志性交互组件：双层悬浮输入底座与术语解析弹窗

## 1. 双层悬浮 Composer（复杂输入场景标杆）

- **上层上下文托盘（`--cx-tray`）**：略窄于主输入卡，只展示最关键的“当前环境 + 目标项目”，让用户一眼确认发往何处，避免误操作。
- **下层悬浮输入卡（`--cx-surface`）**：`22px` 柔和圆角 + 轻柔投影，左下角放置附件与暖橙语义权限提示，右下角收敛模型选择与单色圆形发送键 `↑`。
- **折叠过程流**：多步骤执行日志默认折叠为单行摘要，点击平滑展开明细，结论永远前置。

## 2. 虚线下划线 + 弹簧术语解析弹窗（通俗表达利器）

面向大众或跨角色团队的产品官网与文档，避免直接堆砌生硬黑话：
- **表层人话**：主叙事用通俗、直白的日常语言表达价值。
- **渐进披露**：关键专业词下方加精致虚线下划线（`border-b border-dashed`），**点击触发**（非烦人的鼠标扫过乱弹）以 `240ms` 弹簧动效弹出 `.cx-chrome-glass` 解析卡，含「一句话白话 + 为什么让你更舒服 + 对应专业术语」，自动避让视口边缘，按 `Esc` 或点击外部轻盈收起。

---

<!-- FILE: reference/03-diff-review-and-worktree.md -->

# 03 · 变更审阅、行级批注与零弹窗撤销闭环

## 1. 高对比纯色审阅区

- 变更文件列表采用紧凑等宽字体（`tabular-nums`）统计增删数，代码 Diff 主体 100% 实色不透明。
- 悬停行首浮现批注入口，点击后直接在对应行下展开内联输入框，回车即附加批注，零跳转打断。

## 2. 零弹窗即时撤销（替代 window.confirm）

- 严禁使用阻塞式 `window.confirm / window.alert`（`CX07`）。
- 删除、丢弃、重置等破坏性操作采用**即时生效 + 顶部居中 HUD 提示条（4.5 秒一键撤销）**，既快又安心。

---

<!-- FILE: reference/04-apple-materials-and-accessibility.md -->

# 04 · Apple 两层材质铁律与 WCAG 无障碍红线

> Apple HIG: *"Don't use Liquid Glass in the content layer… including it in the content layer can result in unnecessary complexity and a confusing visual hierarchy."*

## 1. 内容层 vs 功能浮层

| 层级 | 范围 | 规范 |
| :--- | :--- | :--- |
| **内容层（Content）** | 正文、标题、数据卡片、表格、代码、Diff | **100% 纯净实色不透明**，靠柔和留白、1px 边线与轻阴影建立层次 |
| **功能浮层（Chrome）** | 置顶导航栏、弹层弹窗、术语解析卡、顶部 HUD | 使用 `.cx-chrome-glass`（高不透明度 tint + `saturate(180%) blur(20px)` + 顶部 `1px` 内高光） |

## 2. 三重无障碍底线（全部自动化守护）

1. **减少透明度降级**：`@media (prefers-reduced-transparency: reduce)` 回退为不透明实色（`CX12`）。
2. **减弱动态降级**：`@media (prefers-reduced-motion: reduce)` 归零过渡与关键帧动画（`CX11`）。
3. **对比度实算**：主文 ≥ 7.0:1，次级说明/标签/信号色 ≥ 4.5:1，通过 `scripts/contrast.mjs` 实算 33 组亮/暗/OLED 语义色对。

---

<!-- FILE: reference/05-dual-persona-review-and-lens.md -->

# 05 · 双人格设计评审与 5 维透镜（`/craft review`）

执行 `/craft review` 时同时激活两种互补人格：
1. **HIG 规范审查官**：只看实测数字——对比度、热区尺寸、两层材质合规、键盘焦点与系统降级。
2. **独立工作室设计总监**：拒绝平庸模板味——检查是否具备产品专属签名元素、文字是否通俗耐看、能否再删去一个多余元素。

## 五维评审透镜（按优先级）
1. **无障碍与可读性**：对比度 ≥ 4.5:1 / 7.0:1，字阶与行宽不累眼，支持键盘与系统降级。
2. **结构与鲁棒性**：空态/加载/报错齐全，超长文案不撑爆，窄屏到超宽屏都自然。
3. **材质与视觉工艺**：严守内容层不透明、浮层微玻璃；克制配色，无霓虹渐变与重阴影。
4. **现代动效与交互手感**：3 层人眼物理曲线跟手自然，操作零阻塞、破坏性动作带 Undo。
5. **文案清晰度**：说人话，专业词通过虚线弹窗渐进披露，零营销废话。

---

<!-- FILE: reference/06-polish-pack-and-cross-platform.md -->

# 06 · Layer 1 热插拔美化包与跨平台词汇映射

## 1. 4 套零侵入风格预设
1. `00-cupertino-codex`（默认）：柔灰衬纯白悬浮画布 + 空气微阴影；
2. `01-liquid-glass-chrome`：功能浮层增强 Apple 2026 轻光学磨砂与 `1px` 上沿高光；
3. `02-pure-codex-flat`：紧致圆角、零投影、1px 发丝硬切深色工程秩序；
4. `03-obsidian-oled`：纯黑 `#000000` 外框 + `#0B0B0D` 主画布，夜间零眩光。

## 2. 跨平台原生等价表

| 设计概念 | Web / Electron / Tauri | SwiftUI / macOS 26+ | Flutter | React Native |
| :--- | :--- | :--- | :--- | :--- |
| **悬浮实色画布** | `--cx-bg` + `rounded-[16px] --cx-canvas` | `NavigationSplitView` + inset 容器 | `Scaffold` 灰底 + 圆角实色卡片 | 分栏容器 + 圆角实色 `View` |
| **功能浮层微玻璃** | `.cx-chrome-glass` + 降级 | 原生 `.glassEffect()` | 浮层 `BackdropFilter` | `expo-blur` |
| **物理弹簧动效** | `templates/motion.css` 3 层曲线 | `.spring(response: 0.3, dampingFraction: 0.85)` | `SpringSimulation` / `Curves.easeOutCubic` | `Animated.spring` / Reanimated |
| **中英舒适排版** | `templates/typography.css` | Dynamic Type + `.monospacedDigit()` | `FontFeature.tabularFigures()` | `fontVariant: ['tabular-nums']` |

---

<!-- FILE: reference/07-deterministic-audit-and-contrast.md -->

# 07 · 确定性审计（CX01–CX12）与 WCAG 对比度门禁

```bash
node scripts/contrast.mjs templates/tokens.css
node scripts/audit-ui.mjs src --strict
```

| 编号 | 级别 | 拦截项 | 正确做法 |
| :--- | :--- | :--- | :--- |
| **CX01** | P0 | 装饰性霓虹渐变与荧光阴影 | 回归中性画布，仅留单一焦点与语义信号色 |
| **CX02** | P0 | 左侧装饰粗彩条（`border-l-2/4/8`） | 用 `1px` 发丝线或柔和圆角背景高亮 |
| **CX03** | P0 | 静态装饰闪烁点 | 仅用于真实运行态或加载骨架屏 |
| **CX04** | P0 | 硬编码浅色类名缺主题变量 | 全量使用 `var(--cx-*)` 语义变量 |
| **CX05** | P1 | 粗边框与重阴影叠加 | 1px 边线 + 空气感微阴影 |
| **CX06** | P1 | `transition-all` 或 `>= 600ms` 拖沓动画 | 使用 `templates/motion.css` 3 层人眼物理曲线（160–380ms） |
| **CX07** | P1 | 阻塞式 `window.alert / confirm` | 即时生效 + 顶部 HUD 撤销条 |
| **CX08** | P1 | 内容层容器滥用 `backdrop-blur` | 玻璃仅限功能浮层，内容层 100% 不透明 |
| **CX09** | P1 | 硬编码固定屏幕宽度 | 弹性布局适配 320px–2560px |
| **CX10** | P2 | 超宽全大写标签与公关废话 / `✨` | 通俗、克制、直白的现代产品语言 |
| **CX11** | P1 | CSS 含动画缺 `prefers-reduced-motion` | 补全减动效媒体查询 |
| **CX12** | P1 | CSS 用 `backdrop-filter` 缺 `prefers-reduced-transparency` | 补全不透明实色回退 |
| **CX13** | P1 | 直接裸用原生 `<select>` 导致廉价直角黑框菜单 | 改用自定义 `.cx-chrome-glass` Listbox 组件（支持防溢边与上下键） |

---

<!-- FILE: reference/08-motion-typography-and-robustness.md -->

# 08 · 人眼适配物理动效、中英舒适排版与 UI 鲁棒性铁律

本手册确保用本 Skill 搭建的任何项目，不仅第一眼惊艳，而且**长期使用不累眼、极端边界不崩坏**。

---

## 1. 为什么这套动效更符合人眼习惯？

人眼对线性匀速移动（`linear`）非常敏感，会觉得“机械、生硬、突兀”；而自然界物体的运动总是**迅速起势、柔和减速落定**。我们统一采用 3 层纯 GPU 合成动效（直接复用 `templates/motion.css`）：

| 层级 | 时长与曲线 | 适用场景 | 体感目标 |
| :--- | :--- | :--- | :--- |
| **微触感（Micro）** | `160ms` · `cubic-bezier(0.22, 1, 0.36, 1)` | 按钮轻按 `scale(0.975)`、分段控件弹性滑块、轻悬停 | 像真实物理按键一样跟手、干脆 |
| **浮层涌现（Overlay）** | `240ms` · `cubic-bezier(0.16, 1, 0.3, 1)` | 术语解析弹窗、设置面板、顶部 HUD 提示 | 轻盈浮出、收起略快、绝不挡路 |
| **阅读揭示（Reveal）** | `380ms` · `cubic-bezier(0.16, 1, 0.3, 1)` | Tab 切换、区块滚动渐入（仅 `10–12px` 微位移且只触发一次） | 顺滑引导视线、绝不眩晕抢戏 |

---

## 2. 现代中英混排舒适规范（直接复用 `templates/typography.css`）

- **6 级语义字阶**：Display（`clamp(2.125rem, 4.5vw, 3.25rem)`）→ Title → Section → **Body（`15.5px / 1.72` 行高，中文不挤、英文不散）** → Caption（`13px`）→ Mono 数据（`tabular-nums`）。
- **标题平衡断行**：标题启用 `text-wrap: balance`，杜绝最后一行只掉出一个孤零零的汉字。
- **最佳阅读行宽**：长段文字容器限制 `max-width: 66ch`（约 32–38 个汉字），避免视线从右扫回左时跳行疲劳。
- **舒适点击热区**：桌面端可点击按钮高度 ≥ `36px`（紧凑工具条 ≥ `28px`），移动端 ≥ `44px`。

---

## 3. 通用项目 UI 鲁棒性 6 大防线

用本 Skill 创建新项目基底时，必须同步考虑以下真实边界状态：
1. **加载态（Loading）**：用柔和骨架屏占位，不让页面高度剧烈跳动（零 CLS）。
2. **空状态（Empty）**：高留白居中图标 + 一句直白引导 + 一个明确主操作按钮。
3. **错误与撤销（Error / Undo）**：明确说清原因与恢复路径，破坏性操作一律用顶部 HUD 撤销条。
4. **超长文本防撑爆**：Flex/Grid 子项一律加 `min-w-0`，单行标题加 `truncate`，按钮文字加 `whitespace-nowrap` 防意外折成两行。
5. **弹层防溢边**：悬浮菜单与术语解析弹窗动态检测视口边界，绝不被屏幕边缘裁切。
6. **四重系统适配**：同时经受住浅色、深色/OLED、`prefers-reduced-motion` 与 `prefers-reduced-transparency` 四重切换考验。

---

## 4. 原生与小众浏览器控件全方位样式覆盖（拒绝一秒破功）

很多页面主布局很高级，却在点开一个下拉菜单、拖一下滚动条、或浏览器自动填充表单时瞬间显得廉价。起新项目必须直接引入 `templates/controls.css` 并遵守以下 9 项全覆盖清单：

1. **下拉菜单（禁裸 `<select>`，`CX13` 强制拦截）**：Windows / Linux 浏览器原生 `<select>` 弹层永远是丑陋直角黑框。必须改用自定义 `.cx-chrome-glass` 浮层 Listbox（带 `createPortal` 防裁切、自动向上/向下翻转、选项副标题、选中对勾与 `ArrowUp / ArrowDown / Enter / Escape` 键盘导航）。
2. **全局与局部滚动条**：统一隐藏 Windows 上下三角按钮，设为 7px 极细圆角半透明胶囊，随浅色/深色/OLED 自动换色。
3. **`color-scheme` 系统底色同步**：亮色声明 `color-scheme: light`、暗色/OLED 声明 `color-scheme: dark`，杜绝暗夜模式下系统原生滚动槽和日期控件泛白。
4. **文本选中与输入框光标**：用 `::selection` 柔蓝半透明底替代刺眼默认蓝，`caret-color` 统一跟随 `--cx-accent`。
5. **浏览器自动填充去脏底**：覆盖 `:-webkit-autofill` 消除 Chrome/Edge 自动填充账号密码时的土黄/脏蓝底色。
6. **数字与搜索输入框清理**：隐藏 `input[type="number"]` 过时的上下微调小箭头与 `input[type="search"]` 丑陋蓝叉。
7. **开关 / 勾选 / 单选 / 滑块全精雕**：使用 `.cx-switch`（弹性拨动）、`.cx-checkbox`（圆角勾选回弹）、`.cx-radio`（同心圆）、`.cx-range`（细轨带阴影圆钮）替代系统丑表单。
8. **焦点环与移动端防蓝闪**：全局 `-webkit-tap-highlight-color: transparent` 消除触屏蓝闪；仅在键盘 `:focus-visible` 时呈现 `2px` 偏移精致焦点环。
9. **原生 `<details>`、`<dialog>::backdrop` 与中文 IME 防误发**：消除 `<summary>` 丑三角、柔和暗幕遮罩，并在回车提交时务必检查 `!e.nativeEvent.isComposing` 防止中文拼音选词误发。

---

<!-- FILE: commands/playbooks.md -->

# /craft 7 条双模态指令执行剧本（兼容 /codex * 别名）

## 阶段一 · 定地基：`/craft init`
- 加载：`reference/01-fusion-philosophy-and-layout.md` + `templates/tokens.css` + `templates/motion.css` + `templates/typography.css`
- 目标：确定 4 类项目场景之一、锁定专属签名元素、注入三件套 CSS 地基并跑 `contrast.mjs`。

## 阶段二 · 搭结构：`/craft layout` & `/craft diff`
- 加载：`reference/01-fusion-philosophy-and-layout.md` + `reference/08-motion-typography-and-robustness.md` + `reference/03-diff-review-and-worktree.md`
- 目标：搭建悬浮实色画布、响应式退化、6 大鲁棒性状态防线与零弹窗撤销闭环。

## 阶段三 · 调手感：`/craft composer` & `/craft pack`
- 加载：`reference/02-dual-composer-and-hero.md` + `reference/06-polish-pack-and-cross-platform.md`
- 目标：接入 3 层人眼物理动效、弹性滑块、虚线术语弹窗、双层输入底座与 4 套热插拔美化包。

## 阶段四 · 审体验与过体检：`/craft review` & `/craft audit`
- 加载：`reference/05-dual-persona-review-and-lens.md` + `reference/07-deterministic-audit-and-contrast.md`
- 目标：执行双人格 5 维评审，串行跑通 `contrast.mjs` 与 `audit-ui.mjs --strict` 直至全绿。
