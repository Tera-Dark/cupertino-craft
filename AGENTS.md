# AGENTS.md — Cupertino Craft 仓库维护守则

本仓库同时托管 **可分发给外部 AI Agent 的 `cupertino-craft/` Skill 包** 与 **React + Tailwind v4 交互式规范工作台**。修改本仓库代码或文档前，请遵守以下硬边界：

## 核心红线（不可违反）
1. **单点真相（Single Source of Truth）**：`cupertino-craft/` 目录下的全部 20 份文件均为导出产物。**严禁直接手改 `cupertino-craft/` 内的文件**——必须修改 `src/data/skillFiles.ts`，再执行 `npm run export:skill` 同步覆盖。
2. **双数据源同步**：新增或修改 `/cupertino` 指令与反 AI 味检测规则时，必须同时更新 `src/data/skillFiles.ts`（Skill 文档源）与 `src/data/commandsAndRules.ts`（工作台交互数据源），保持指令数、规则编号与分级一致。
3. **模板字符串转义**：`src/data/skillFiles.ts` 以 JS 模板字面量承载 Markdown，正文中出现的反引号必须转义为 `` \` ``，修改后务必执行 `npm run export:skill` 验证可执行性。
4. **狗粮纪律（Dogfooding）**：修改 `src/` 工作台 UI 时，自身必须遵守 Cupertino Craft 红线（同心圆角、去胶囊化、Light/Dark 双态及 `prefers-reduced-motion` / `prefers-reduced-transparency` / `prefers-contrast` 降级）。
5. **不硬编码数量文案**：工作台组件中的文件数、指令数、规则数均从 `SKILL_FILES`、`CUPERTINO_COMMANDS`、`ANTI_SLOP_RULES` 动态读取。

## 常用命令
```bash
npm run dev           # 启动本地工作台（http://localhost:3000）
npm run export:skill  # 从 src/data/skillFiles.ts 重新导出 cupertino-craft/ 全量 20 份文件
npm run lint          # 运行 TypeScript 类型检查（tsc --noEmit）
npm run build         # 运行 Vite 生产构建
```

## 深入文档指针
| 路径 | 用途 |
| :--- | :--- |
| `README.md` | 外部用户安装指南、指令路由表与仓库概览 |
| `CONTRIBUTING.md` | 规则编写标准与 PR 提交规范 |
| `src/data/skillFiles.ts` | Skill 宪法、9 份专项手册、多 Agent 入口与模板唯一数据源 |
| `src/data/commandsAndRules.ts` | 14 条 `/cupertino` 指令与 36 条审计规则交互数据源 |
| `scripts/export-skill.ts` | Skill 包导出脚本（同步生成 `cupertino-craft/` 与 `ALL-IN-ONE-PROMPT.md`） |
| `cupertino-craft/SKILL.md` | 导出的 Skill 主入口宪法（只读产物，勿手改） |
