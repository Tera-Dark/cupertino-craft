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
