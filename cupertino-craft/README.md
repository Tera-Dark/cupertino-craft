# Cupertino Craft v2.0

融合 **pbakaus/impeccable** 的模块化 Skill 路由架构、**Apple Human Interface Guidelines（2026 八大原则 × Liquid Glass 双层规范）** 与 **工作室主见评审法**，让任意未经专门视觉微调的 AI 模型都能稳定产出克制、精密、有产品辨识度的苹果级界面。

---

## 目录结构（20 份标准 Skill 文件）

```text
cupertino-craft/
├── SKILL.md                             # 主入口宪法、2026 八大原则、10 条量化红线与指令路由
├── AGENTS.md                            # Codex / 通用 Agent 开箱即用入口
├── GEMINI.md                            # Antigravity / Gemini 开箱即用入口
├── .cursorrules                         # Cursor IDE 开箱即用入口
├── README.md                            # 安装与使用说明
├── LICENSE                              # MIT 开源协议
├── ALL-IN-ONE-PROMPT.md                 # 单文件合并版（直粘任意对话模型）
├── reference/
│   ├── 01-philosophy-and-modes.md       # 2026 八大原则 × 经典传承 × 4 种界面模式
│   ├── 02-spatial-and-geometry.md       # 同心圆角公式、4pt 网格与 Grouped Inset List
│   ├── 03-typography-and-copy.md        # 中英光学字距、Dynamic Type 与 Apple 微文案
│   ├── 04-color-materials-darkmode.md   # 60-30-10、Vibrancy 材质与暗色抬升
│   ├── 05-motion-and-interaction.md     # WWDC 弹簧物理预设与触控无障碍
│   ├── 06-anti-slop-detectors.md        # 36 条确定性反 AI 味与 HIG 源码审计规则
│   ├── 07-liquid-glass-and-layers.md    # Liquid Glass 双层架构、变体、色彩预算与跨端实现
│   ├── 08-craft-heritage-and-review.md  # 工作室主见、五透镜评审法与专项交互模式
│   └── 09-cross-platform-mapping.md     # Web / SwiftUI / Tauri / Electron / Flutter / RN 词表
├── commands/
│   └── playbooks.md                     # 14 条 /cupertino 设计调校、主见重构与审计剧本
└── templates/
    ├── tokens.css                       # Light/Dark 语义变量 + Liquid Glass + 无障碍三态降级
    ├── PRODUCT.template.md              # /cupertino init 产品语境、主旨与记忆点模板
    └── DESIGN.template.md               # /cupertino tokenize 设计系统模板
```

---

## 快速安装与使用

### 1. 通过 Agent Skills CLI 安装（推荐）
```bash
npx skills add Tera-Dark/cupertino-craft
```

### 2. Claude Code / Antigravity / OpenAI Codex 手动安装
```bash
# Claude Code 项目级 / 全局安装
mkdir -p .claude/skills && cp -r cupertino-craft .claude/skills/cupertino-craft

# Antigravity 项目级安装（内置 GEMINI.md 入口）
mkdir -p .agents/skills && cp -r cupertino-craft .agents/skills/cupertino-craft
```

### 3. Cursor / Windsurf
直接将包内的 `.cursorrules` 复制到项目根目录，或将 `SKILL.md` 放入 `.cursor/rules/cupertino-craft.mdc`，按需 `@reference/` 加载对应专项手册。

### 4. 任意通用大模型（ChatGPT / Gemini / DeepSeek / Qwen 网页版）
直接复制 `ALL-IN-ONE-PROMPT.md` 粘贴为 System Prompt 或首条对话消息，即可在对话中使用：
- `/cupertino init 规划一个 macOS 风格的个人财务看板`
- `/cupertino glass 校准顶栏与侧栏的 Liquid Glass 分层与降透明度回退`
- `/cupertino craft 消除当前页面的白板模板味，确立唯一产品记忆点`
- `/cupertino critique 用五透镜法评审当前界面并输出 What/Why/Fix 报告`
- `/cupertino audit 对当前源码执行 36 条反 AI 味与 HIG 审计`

---

## 致谢与设计灵感
- Skill 模块化路由、原子指令与反 AI Slop 确定性检测思想受 [pbakaus/impeccable](https://github.com/pbakaus/impeccable) 启发
- Apple 2026 八大原则、Liquid Glass 双层架构、五透镜评审法、工作室主见透镜与跨平台词表受 [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) 启发
- 视觉与交互原则遵循 Apple Human Interface Guidelines
