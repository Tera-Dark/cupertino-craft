# AGENTS.md — Cupertino Craft Agent 操作指引

当进行界面设计、前端重构、Liquid Glass 材质落地、无障碍体检或 UI/UX 代码审计时，严格遵循本目录的 Cupertino Craft 规范：

1. **先读宪法**：完整阅读 `SKILL.md`，遵循 1→5 冲突仲裁优先级、Apple 2026 八大原则、10 条量化红线与工作纪律。
2. **按需加载手册**（每次只加载 2–4 份最相关文件，不要盲目全量灌入）：
   - 架构与原则：`reference/01-philosophy-and-modes.md`、`reference/02-spatial-and-geometry.md`
   - 排版与微文案：`reference/03-typography-and-copy.md`
   - 色彩与暗黑模式：`reference/04-color-materials-darkmode.md`、`templates/tokens.css`
   - Liquid Glass 与双层架构：`reference/07-liquid-glass-and-layers.md`
   - 弹簧物理与交互：`reference/05-motion-and-interaction.md`
   - 源码审计与五透镜评审：`reference/06-anti-slop-detectors.md`、`reference/08-craft-heritage-and-review.md`
   - 跨平台映射（SwiftUI / Tauri / Electron / Flutter / RN）：`reference/09-cross-platform-mapping.md`
3. **响应 `/cupertino` 指令**：收到 `/cupertino <verb>` 时，按 `commands/playbooks.md` 中对应剧本分步执行。
4. **实测与克制**：用具体数值和 `path:line` 说话；区分规范引用与个人设计判断；好设计给简短评审并写出 What Works，不磨平产品个性。
