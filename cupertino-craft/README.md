# Cupertino Craft

结合 **pbakaus/impeccable** 的模块化 Skill 架构与 **Apple Human Interface Guidelines (HIG)** 设计哲学，让任意未经专门视觉微调的 AI 模型都能稳定产出克制、精准、具备苹果味的界面。

---

## 目录结构（14 份标准 Skill 文件）

```text
cupertino-craft/
├── SKILL.md                             # 主入口宪法、8 条量化红线与指令路由
├── README.md                            # 安装与使用说明
├── LICENSE                              # MIT 开源协议
├── ALL-IN-ONE-PROMPT.md                 # 单文件合并版（直粘任意对话模型）
├── reference/
│   ├── 01-philosophy-and-modes.md       # Clarity/Deference/Depth × 4 种界面模式
│   ├── 02-spatial-and-geometry.md       # 同心圆角公式、4pt 网格与 Grouped Inset List
│   ├── 03-typography-and-copy.md        # 中英光学字距、Dynamic Type 与 Apple 微文案
│   ├── 04-color-materials-darkmode.md   # 60-30-10、Vibrancy 材质与暗色抬升
│   ├── 05-motion-and-interaction.md     # WWDC 弹簧物理预设与触控无障碍
│   └── 06-anti-slop-detectors.md        # 28 条确定性反 AI 味硬检测规则
├── commands/
│   └── playbooks.md                     # 12 条 /cupertino 设计调校与审计剧本
└── templates/
    ├── tokens.css                       # 开箱即用的 Light/Dark 语义变量底座
    ├── PRODUCT.template.md              # /cupertino init 产品语境模板
    └── DESIGN.template.md               # /cupertino tokenize 设计系统模板
```

---

## 快速安装与使用

### 1. 通过 Agent Skills CLI 安装（上传 GitHub 后）
```bash
npx skills add <your-github-username>/cupertino-craft
```

### 2. Claude Code / Antigravity / OpenAI Codex 手动安装
```bash
# 项目级安装
mkdir -p .claude/skills
cp -r cupertino-craft .claude/skills/cupertino-craft

# 全局安装
cp -r cupertino-craft ~/.claude/skills/cupertino-craft
```

### 3. Cursor / Windsurf
将 `SKILL.md` 复制为 `.cursor/rules/cupertino-craft.mdc`，并在需要精细调校时引用 `reference/` 下对应手册。

### 4. 任意通用大模型（ChatGPT / Gemini / DeepSeek / Qwen 网页版）
直接复制 `ALL-IN-ONE-PROMPT.md` 粘贴为 System Prompt 或首条对话消息，即可在对话中使用：
- `/cupertino init 规划一个 macOS 风格的个人财务看板`
- `/cupertino clarify 精简当前页面的卡片边框与胶囊标签`
- `/cupertino audit 对当前组件执行 28 条反 AI 味审查`

---

## 致谢与设计灵感
- 架构范式受 [pbakaus/impeccable](https://github.com/pbakaus/impeccable) 启发
- 视觉与交互原则遵循 Apple Human Interface Guidelines (Clarity · Deference · Depth)
