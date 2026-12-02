# 贡献指南 · Contributing to Cupertino Craft

欢迎一起打磨这套面向任意 AI 模型的 Apple 设计哲学 Skill！为了让规范保持高度可执行且零废话，提交 PR 前请遵循以下约定：

## 1. 规则编写原则（最重要）
- **量化优先于形容词**：不要写“圆角应该更柔和”、“间距要舒适”，请给出明确公式、像素阶梯或 CSS 数值（如 `r_inner = max(0, r_outer - padding)`、中文正文行高 `1.65`、正文对比度 `≥ 4.5:1`）。
- **必须附带正反代码对比**：新增反 AI Slop / HIG 规则时，必须同时在 `src/data/commandsAndRules.ts` 与 `src/data/skillFiles.ts` 中补齐 `❌ AI 常见错法` 与 `✅ Cupertino Craft 规范写法`，并标注 P0 / P1 / P2 严重度。
- **严控单文件长度**：保持 `SKILL.md` 精炼高密度（建议 ≤ 200 行），长篇细节放入 `reference/` 下按需路由加载。

## 2. 单点真相同步（Single Source of Truth）
所有 Skill 规范源内容维护在 `src/data/skillFiles.ts` 中，**切勿直接手动修改 `cupertino-craft/` 下的导出文件**。编辑完成后，运行同步脚本自动更新全部 20 份文件（含 `ALL-IN-ONE-PROMPT.md`）：

```bash
npm run export:skill
```

提交前请运行类型检查与构建确认无误：

```bash
npm run lint
npm run build
```

## 3. 欢迎的贡献方向
- 补充 **SwiftUI / UIKit / AppKit / Tauri / Flutter / React Native** 更深入的组件级正反代码范例
- 扩展 **visionOS / watchOS** 空间与腕表平台专项实践手册
- 补充可验证的反 AI Slop 与无障碍确定性规则（附 P0 / P1 / P2 分级）
- 补充英文版独立 Skill 变体或实测不同模型（Claude / GPT / Gemini / DeepSeek）的对比案例
