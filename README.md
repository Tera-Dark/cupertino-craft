<div align="center">

# Cupertino Craft

**融合 `pbakaus/impeccable` 架构与 Apple HIG 设计哲学的 AI Agent 设计技能包与交互式规范工作台**

让任意未经专门视觉微调的 AI 模型（Claude / GPT / Gemini / DeepSeek / Qwen / Cursor / Codex），读完即可稳定产出克制、精准、零"AI 廉价味"的苹果级界面。

<br />

<img src="./docs/assets/hero-studio.jpg" alt="Cupertino Craft — 精密阳极氧化铝与光学圆角玻璃模型" width="100%" />

<br />

[快速接入](#-快速开始4-种接入方式) · [前后效果对比](#-为什么需要-cupertino-craft) · [实操对话示例](#-30-秒上手实操对话示例) · [12 条设计指令](#-12-条-cupertino-指令路由器) · [启动交互工作台](#-运行本地交互式规范工作台)

</div>

---

## 为什么需要 Cupertino Craft？

直接对通用 AI 说「帮我设计一个苹果风界面」，模型通常会输出**白底死灰卡片、糊成一团的毛玻璃、嵌套圆角边框、满屏彩色胶囊标签和紫蓝霓虹按钮**。

原因在于，大模型无法凭"高级感 / 极简 / 苹果味"这类抽象形容词做确定性排版决策。**Cupertino Craft** 借鉴了 [`pbakaus/impeccable`](https://github.com/pbakaus/impeccable) 的模块化 Skill 路由与确定性反 AI Slop 检测思想，把 Apple Human Interface Guidelines 的 **Clarity（清晰）、Deference（顺从）、Depth（纵深）** 翻译成了 **8 条不可妥协的量化数学红线、4 种界面模式、12 条原子级指令与 28 条硬审查规则**。

<p align="center">
  <img src="./docs/assets/before-after.svg" alt="未约束 AI 默认输出 vs 读取 Cupertino Craft Skill 后的苹果级界面对比" width="100%" />
</p>

---

## 核心设计引擎一览

### 1. 四种界面模式路由（Surface Modes）
融合 Impeccable v4 模式体系与 Apple 四大产品原型。在写第一行代码前先锁定模式，避免官网宣传页与后台工具风格串味：

<p align="center">
  <img src="./docs/assets/surface-modes.svg" alt="Cupertino Craft 四种苹果界面模式：Showcase、Utility、Reading、Ambient" width="100%" />
</p>

### 2. 用数学公式与色彩预算取代抽象审美
- **同心圆角公式**：`r_inner = max(0, r_outer - padding)`，终结内外等圆角导致的转角畸变。
- **60-30-10 中性画布纪律**：60% 中性画布 + 30% 结构表面 + ≤10% 单一系统强调色。
- **暗黑模式逐级抬升（Elevation = Lighter）**：`#0B0B0D → #161618 → #242426 → #2C2C2E` 阶梯灰度 + 1px 内高光发丝边。

<p align="center">
  <img src="./docs/assets/concentric-geometry.svg" alt="同心圆角几何公式与 60-30-10 色比及暗黑模式抬升阶梯" width="100%" />
</p>

---

## 快速开始（4 种接入方式）

### 方式一：通过 Agent Skills CLI 一键安装（推荐）
```bash
npx skills add <your-github-username>/cupertino-craft
```

### 方式二：Claude Code / OpenAI Codex / Antigravity
将仓库中的 `cupertino-craft/` 目录复制到项目或全局 Skills 目录：
```bash
# 项目级安装
mkdir -p .claude/skills
cp -r cupertino-craft .claude/skills/cupertino-craft

# 全局安装（所有项目生效）
cp -r cupertino-craft ~/.claude/skills/cupertino-craft
```

### 方式三：Cursor / Windsurf
```bash
mkdir -p .cursor/rules
cp cupertino-craft/SKILL.md .cursor/rules/cupertino-craft.mdc
```
需要精细调校时，在对话中直接 `@cupertino-craft/reference/02-spatial-and-geometry.md` 等专项手册即可按需加载。

### 方式四：任意通用对话大模型（ChatGPT / Gemini / DeepSeek / Qwen 网页版）
无需任何 CLI 或本地配置：
1. 打开仓库中的单文件合并版：[`cupertino-craft/ALL-IN-ONE-PROMPT.md`](./cupertino-craft/ALL-IN-ONE-PROMPT.md)
2. 复制全文粘贴为 System Prompt 或新对话的首条消息
3. 直接开始用 `/cupertino` 指令生成或重构界面

---

## 30 秒上手：实操对话示例

把 `cupertino-craft` 接入 AI 后，推荐按以下 **3 步闭环** 使用，而不是靠一句模糊的"帮我做好看点"：

```text
# 第 1 步：先定模式与产品语境（防止风格跑偏）
/cupertino init 我要做一个桌面端个人订阅费用管理面板，支持按月统计和即将扣费提醒。

# 第 2 步：按规范生成后，针对局部手感精确调校
/cupertino clarify 去掉列表里的彩色分类胶囊和嵌套卡片，改成 Grouped Inset List。
/cupertino typeset 给所有金额和日期加上 tabular-nums 等宽对齐，收紧主标题字距。

# 第 3 步：上线前跑一遍 28 条确定性反 AI 味终检
/cupertino audit 扫描当前页面组件，按 P0 / P1 / P2 列出违背苹果味与无障碍规范的问题并直接修复。
```

---

## 12 条 `/cupertino` 指令路由器

借鉴 `pbakaus/impeccable` 的精准设计词表，按工作流分为 4 个阶段：

| 阶段 | 指令 | 作用 | 路由手册 |
| :--- | :--- | :--- | :--- |
| **规划与设定** | `/cupertino init` | 确立产品语义上下文（`PRODUCT.md`）与 4 种界面模式 | `reference/01-philosophy-and-modes.md` |
| **规划与设定** | `/cupertino shape` | 规划 Split View / 3 区顶栏骨架与 Grouped Inset List | `reference/01-philosophy-and-modes.md` |
| **规划与设定** | `/cupertino tokenize` | 抽取 Light / Dark / Elevated 语义 CSS Variables | `templates/tokens.css` |
| **苹果味调校** | `/cupertino clarify` | 削减嵌套卡片、胶囊标签墙、装饰图标与公关废话 | `reference/03-typography-and-copy.md` |
| **苹果味调校** | `/cupertino typeset` | 校准 Display 负字距、60–68ch 行宽与 `tabular-nums` | `reference/03-typography-and-copy.md` |
| **苹果味调校** | `/cupertino depth` | 修正同心圆角、1px 发丝线与四档 Vibrancy 毛玻璃 | `reference/02-spatial-and-geometry.md` |
| **苹果味调校** | `/cupertino spring` | 接入 WWDC Snappy / Smooth 弹簧物理与触控反馈 | `reference/05-motion-and-interaction.md` |
| **苹果味调校** | `/cupertino colorize` | 收敛 60-30-10 色比、单一强调色与暗色对比度补偿 | `reference/04-color-materials-darkmode.md` |
| **诊断与审计** | `/cupertino audit` | 执行 28 条确定性反 AI Slop 检测，输出 P0–P2 报告 | `reference/06-anti-slop-detectors.md` |
| **诊断与审计** | `/cupertino critique` | 从 Clarity / Deference / Depth / Craft 四维评审重构 | `commands/playbooks.md` |
| **打磨与交付** | `/cupertino polish` | 像素对齐、统一图标线宽、缩进发丝线与光学居中 | `commands/playbooks.md` |
| **打磨与交付** | `/cupertino harden` | 补齐空态、骨架屏、超长文本截断、暗色与减动效降级 | `commands/playbooks.md` |

---

## 仓库目录结构

本仓库同时包含 **可直接挂载给 AI 的 `cupertino-craft/` Skill 文件包** 与 **可视化交互规范工作台（React + Tailwind v4）**：

```text
cupertino-craft/                         # 仓库根目录
├── README.md                            # 项目说明与视觉示例文档
├── LICENSE                              # MIT 开源协议
├── CONTRIBUTING.md                      # 贡献指南
├── docs/assets/                         # README 视觉示意与对比图
│   ├── hero-studio.jpg                  # 工业材质主视觉图
│   ├── before-after.svg                 # AI Slop vs Cupertino Craft 前后对比图
│   ├── surface-modes.svg                # 四种界面模式架构图
│   ├── concentric-geometry.svg          # 同心圆角公式与 60-30-10 色比图
│   └── vibrancy-backdrop.jpg            # Vibrancy 毛玻璃实验背景图
├── cupertino-craft/                     # 可直接安装到任意 AI Agent 的标准 Skill 包
│   ├── SKILL.md                         # 主入口宪法、8 条红线与指令路由表
│   ├── ALL-IN-ONE-PROMPT.md             # 单文件合并版（直粘 ChatGPT/Gemini/DeepSeek）
│   ├── reference/                       # 6 份专项实践手册（01-06）
│   ├── commands/playbooks.md            # 12 条 /cupertino 指令执行剧本
│   └── templates/                       # tokens.css + PRODUCT / DESIGN 模板
├── scripts/export-skill.ts              # 同步生成 cupertino-craft/ 目录的脚本
└── src/                                 # 交互式规范工作台源码（含 4 大交互实验台 & .zip 导出）
```

---

## 运行本地交互式规范工作台

除了直接使用 `cupertino-craft/` 目录中的 Markdown Skill 文件，你还可以本地启动配套的交互式工作台，在浏览器里实时调试同心圆角、Vibrancy 毛玻璃、WWDC 弹簧物理曲线、勾选 28 条审计清单或一键导出 `.zip` 包：

```bash
npm install
npm run dev
```

打开 `http://localhost:3000` 即可体验。若修改了 `src/data/skillFiles.ts` 中的规范内容，运行以下命令即可同步更新 `cupertino-craft/` 目录：

```bash
npx tsx scripts/export-skill.ts
```

---

## 致谢与协议

- Skill 架构、命令路由与确定性反 AI Slop 思想受 [pbakaus/impeccable](https://github.com/pbakaus/impeccable) 启发
- 设计原则与几何光学标准遵循 Apple Human Interface Guidelines（Clarity · Deference · Depth）
- 本项目基于 [MIT License](./LICENSE) 开源，欢迎提交 PR 共同完善更多平台（SwiftUI / visionOS / React Native）的实践手册。
