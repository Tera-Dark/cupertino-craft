# 贡献指南 · Contributing to Cupertino Craft

欢迎一起打磨这套面向任意 AI 模型的 Apple 设计哲学 Skill！为了让规范保持高度可执行且零废话，提交 PR 前请遵循以下约定：

## 1. 规则编写原则（最重要）
- **量化优先于形容词**：不要写"圆角应该更柔和"、"间距要舒适"，请给出明确公式、像素阶梯或 CSS 数值（如 `r_inner = max(0, r_outer - padding)`、中文正文行高 `1.65`）。
- **必须附带正反代码对比**：新增反 AI Slop 规则时，必须同时给出 `❌ AI 常见错法` 与 `✅ Cupertino Craft 规范写法`，让未经微调的模型一看即懂。
- **严控单文件长度**：保持 `SKILL.md` 精炼高密度，长篇细节放入 `reference/` 下按需路由加载。

## 2. 单点真相同步（Single Source of Truth）
所有 Skill 规范源内容维护在 `src/data/skillFiles.ts` 中。编辑完成后，请运行同步脚本自动更新 `cupertino-craft/` 目录下的全部文件：

```bash
npx tsx scripts/export-skill.ts
```

提交前请运行类型检查与构建确认无误：

```bash
npm run lint
npm run build
```

## 3. 欢迎的贡献方向
- 新增 **SwiftUI / AppKit / React Native** 原生平台专项参考手册
- 补充更多可验证的反 AI Slop 确定性规则（附 P0/P1/P2 分级）
- 补充英文版独立 Skill 变体或实测不同模型（Claude / GPT / Gemini / DeepSeek）的对比案例
