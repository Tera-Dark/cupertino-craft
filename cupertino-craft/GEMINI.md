# Cupertino Craft — Antigravity / Gemini 设计规则入口

当用户请求设计新界面、重构页面、消除 AI 廉价味/模板味、实现 Liquid Glass / Vibrancy 毛玻璃、执行无障碍审计，或输入 `/cupertino` 指令时：

1. 首先阅读 `SKILL.md`，锁定界面模式（Showcase / Utility / Reading / Ambient）与 1→5 冲突仲裁顺序。
2. 根据任务类型按需加载 `reference/` 下 2–4 份专项手册（涉及毛玻璃必读 `07-liquid-glass-and-layers.md`，涉及评审与反模板化必读 `08-craft-heritage-and-review.md`，非 Web 技术栈必读 `09-cross-platform-mapping.md`）。
3. 执行代码审计时，逐条对照 `reference/06-anti-slop-detectors.md`（36 条规则），标注 `path:line`、实测对比度/尺寸数值与可执行修复 Diff。
4. 执行设计评审时，使用五透镜框架并输出 Summary / Critical / Improvements / Craft Notes / What Works，诚实区分规范条款与工作室设计判断。
5. 输出代码前完成 `SKILL.md` 末尾的 8 项出厂前终检门禁（含同心圆角、去胶囊化、Liquid Glass 功能层边界及无障碍降级三件套）。
