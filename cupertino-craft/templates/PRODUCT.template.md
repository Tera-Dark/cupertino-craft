# PRODUCT.md — 产品语境与设计决策记录

> 由 `/cupertino init` 生成，放在项目根目录，确保后续所有页面与组件保持统一苹果味与独特产品主见。

## 1. 产品定位与设计主旨
- **产品名称**：<填写产品名>
- **目标平台与技术栈**：<Web (React/Tailwind) / macOS (SwiftUI/Tauri/Electron) / iOS (Flutter/RN)>
- **核心任务（Design Thesis）**：<用一句话描述这个应用/页面的唯一职责>
- **唯一记忆点（Signature Element）**：<用户关掉页面后最难忘的那 1 处源自产品本身的设计表达，其余一切退居幕后>
- **目标人群与使用场景**：<桌面高频效率 / 移动碎片阅读 / 展示发布 / 沉浸媒体>

## 2. 界面模式（四选一，严禁混用）
- **主模式**：`Utility`（备选：`Showcase` / `Reading` / `Ambient`）
- **参考原型**：<如 macOS Notes / Apple.com / Apple Developer Docs / Apple Music>
- **导航骨架**：<240–260px Split View 侧栏 / 3 区顶栏 / 底部 Tab Bar>

## 3. 视觉与交互约束锚点
- **唯一系统强调色（Accent Tint）**：Light `#0071E3` · Dark `#0A84FF`（占比 ≤ 10%，单屏着色主操作 ≤ 1~2 个）
- **表面层级策略**：内容层采用 60% 中性画布 + 30% 语义表面 + 1px 发丝线（严禁卡片套卡片）；Liquid Glass / 毛玻璃仅用于浮动功能层
- **字体策略**：中英混排（中文行高 1.65，≥24px 标题负字距 `-0.025em`，所有数值 `tabular-nums`，支持系统字体缩放）
- **无障碍与宽容度**：响应 Reduced Motion / Reduced Transparency / Increased Contrast；可撤销操作优先提供 Undo 而非确认弹窗
- **禁止清单**：禁用紫蓝霓虹渐变、静态胶囊标签墙、左侧粗彩条、呼吸绿点、无依据 AI 模板三件套与公关废话文案
