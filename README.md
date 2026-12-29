# Cupertino Craft v5.1 · Universal Codex × Apple Fusion Skill

**一套可直接用来快速搭建各类现代前端项目的开源设计基底 Skill —— 融合 OpenAI Codex 的清晰效率骨架与 Apple HIG 的两层材质、人眼适配物理动效、舒适中英排版及零依赖自动化体检门禁。**

> **核心理念**：让每一个新项目，生来就清晰、顺手、耐看。一套内核适配 4 类常见项目（效率工具 / 产品官网 / 数据看板 / 阅读与表单），自带可直接拷贝的 3 件套零依赖 CSS 地基与 6 道交付门禁。

---

## 核心组成

- **4 类通用项目基底路由**：效率工具与 AI 工作台 · 产品官网与展示页 · 数据看板与后台管理 · 阅读文档与表单设置页。
- **4 件套开箱即用 CSS 地基（`cupertino-craft/templates/`）**：
  - `tokens.css`：亮 / 暗 / OLED 三主题语义变量、两层材质与无障碍降级（33/33 组 WCAG 2.1 对比度全绿）。
  - `motion.css`：零外部依赖的 3 层人眼适配物理弹簧动效（160ms 微触感 / 240ms 浮层涌现 / 380ms 轻量揭示）。
  - `typography.css`：6 级中英混排舒适字阶、平衡标题断行、`66ch` 最佳阅读行宽与等宽数字（`tabular-nums`）。
  - `controls.css`：全方位接管易显廉价的原生与小众浏览器样式（全局无箭头极细滚动条、`color-scheme`、`::selection`、`:-webkit-autofill` 去脏底、`number/search` 箭头清理、精雕 Switch / Checkbox / Radio / Range），并配合 `CX13` 严禁裸用原生 `<select>`。
- **双人格设计评审 + 2 份零依赖自动体检脚本**：`scripts/contrast.mjs`（33 组对比度实算）与 `scripts/audit-ui.mjs`（CX01–CX13 红线扫描）。
- **4 套零侵入热插拔皮肤**：`00 Cupertino Codex` · `01 Liquid Glass Chrome` · `02 Pure Codex Flat` · `03 Obsidian OLED`（兼容 `codex-theme-v1:`）。

---

## 仓库结构

```text
cupertino-craft/
├── README.md
├── AGENTS.md
├── CONTRIBUTING.md
├── cupertino-craft/                     # 自动导出的标准 Skill 分发包（23 份导出文件 + LICENSE）
│   ├── SKILL.md                         # v5.1 通用基底宪法与 4 场景路由
│   ├── AGENTS.md / GEMINI.md / .cursorrules
│   ├── ALL-IN-ONE-PROMPT.md             # 单文件合并版
│   ├── reference/                       # 8 份融合、动效、排版与鲁棒性手册（01-08）
│   ├── commands/playbooks.md            # 7 条 /craft 双模态指令剧本
│   ├── scripts/                         # audit-ui.mjs + contrast.mjs（零依赖）
│   └── templates/                       # tokens.css + motion.css + typography.css + controls.css + 主题模板
├── scripts/                             # 单点真相导出与完整性门禁
└── src/                                 # 公开产品介绍网站与交互手感体验馆
```

---

## 快速开始

```bash
# 1. 作为 Agent Skill 安装
npx skills add <owner>/cupertino-craft

# 2. 本地启动产品介绍网站与交互手感体验馆（http://localhost:3000）
npm install
npm run dev

# 3. 一键同步导出并运行全部 6 道门禁
npm run check
```
