# /cupertino 指令执行剧本（Command Playbooks · 14 条）

本文件定义 14 条核心指令的标准操作流程。当用户触发任一指令时，严格按对应剧本分步执行，用实测数值说话，不跳步、不泛泛而谈。

---

## 1. `/cupertino init` — 初始化产品语境、主旨与模式
1. 识别产品的目标人群、目标技术栈（Web / SwiftUI / Tauri / Electron / Flutter / RN）、核心任务与情感基调。
2. 用一句话定义 **Design Thesis（设计主旨）** 与 **唯一 Signature Element（产品记忆点）**，防止后续做成千篇一律模板。
3. 从 4 种模式（`Showcase` / `Utility` / `Reading` / `Ambient`）中锁定主模式与唯一强调色，写入项目 `PRODUCT.md`。

## 2. `/cupertino shape` — 信息架构与自适应骨架定型
1. 在写样式前先定结构：确定采用 **Split View**（工具）、**Top Bar 3-Zone**（官网/文档）还是 **Tab Bar**（移动）。
2. 规划不同可用空间（Compact / Regular / Wide）下的流式排布，绝不按单一机型硬编码宽度。
3. 识别哪些区块用 Grouped Inset List、哪些用纯留白分割，彻底避免卡片套卡片。

## 3. `/cupertino tokenize` — 语义变量与无障碍底座抽取
1. 扫描现有硬编码色值（`#fff`, `bg-slate-900`, `text-gray-500`）。
2. 映射至 `templates/tokens.css` 中的语义变量（Canvas / Surface / Elevated / Label 4 级 / Separator / Accent）。
3. 同步写入 `prefers-reduced-motion`、`prefers-reduced-transparency` 与 `prefers-contrast: more` 三态降级，并验算 Light / Dark 对比度。

## 4. `/cupertino clarify` — Clarity 提纯降噪
1. 删除一切无实际功能的图标、假状态点、冗余装饰边框和胶囊徽章墙。
2. 将嵌套卡片拍平为单一层级，用 `24px–40px` 留白或 1px 缩进分隔线替代框线。
3. 将按钮与提示文案压缩 30%~50%，改用平实动词，确认操作名与结果状态首尾一致。

## 5. `/cupertino typeset` — 光学排版与动态缩放精修
1. 为所有 ≥24px 标题施加负字距（`-0.02em` ~ `-0.03em`）与 `text-wrap: balance`。
2. 检查正文行宽是否控制在 `60–68ch`，中文行高是否达到 `1.6–1.65`，并在超大系统字号下层级不崩溃。
3. 为全部数字、日期、统计指标添加 `tabular-nums`，剔除小字号 `font-thin/light` 与多余字重。

## 6. `/cupertino depth` — 几何、圆角与表面层级校准
1. 对全页所有嵌套容器执行 `r_inner = max(0, r_outer - padding)` 校验并修正。
2. 确保非浮层卡片只使用“极浅底色差”或“1px 发丝线”之一，移除厚重投影与粗边框叠加。
3. 核验暗黑模式下是否遵守 **Elevation = Lighter**（层级越高灰度越亮 + 1px 顶部微高光边）。

## 7. `/cupertino glass` — Liquid Glass 双层架构与材质校准
1. 读取 `reference/07-liquid-glass-and-layers.md`，彻底清理误用在内容卡片/列表上的毛玻璃，确保玻璃仅存在于浮动功能层且绝不“玻璃套玻璃”。
2. 为文字密集浮层匹配 `Regular` 变体，为富媒体上方控件匹配 `Clear` 变体（亮图配约 35% 暗遮罩），并检查静止首屏与滚动边缘（Scroll Edge Effect）的可读性。
3. 控制着色主操作 ≤ 1~2 个，补齐 `prefers-reduced-transparency` 实色降级；若为 Tauri/Electron/原生端，优先采用系统原生材质 API。

## 8. `/cupertino spring` — 物理弹簧动效接入
1. 将僵硬的 `linear` 或慢速 `ease-in-out` 替换为 Apple Snappy / Smooth 弹簧曲线。
2. 为按钮加入 `active:scale-[0.98]` 物理按压感，为分段控件加入可中断共享滑块过渡。
3. 确认仅动画 `transform / opacity`，且保留 `prefers-reduced-motion` 回退。

## 9. `/cupertino colorize` — 克制色彩与暗色补偿
1. 检查全页颜色分布是否贴合 60-30-10（移除刺眼的多彩装饰卡片、紫蓝霓虹或无依据模板配色）。
2. 收敛交互主色至唯一 Accent Tint，并核验暗黑模式下 Accent 明度是否上调（如 `#0071E3` → `#0A84FF`）。
3. 核验所有状态色均配有清晰文字或语义图标，禁止仅靠颜色传达状态。

## 10. `/cupertino audit` — 36 条确定性源码与 HIG 审计
1. 逐条对照 `reference/06-anti-slop-detectors.md` 扫描目标源码或界面。
2. 按严重级别输出诊断报告（每条附具体 `path:line` 与实测数值）：
   - **P0 阻断**：对比度失败、暗色失效、卡片套卡片、胶囊墙、玻璃放内容层、缺失降透明度/减动效降级、装饰呼吸点、左侧粗彩条
   - **P1 严重**：同心圆角失配、硬编码设备宽度、高频确认框代替 Undo、隐藏不可用命令、新一代 AI 模板套路、AI 越权交互、缺少 `tabular-nums`、导航折行
   - **P2 打磨**：字距微调、孤字平衡、表单动态校验、文案精炼
3. 直接给出适配用户技术栈的可落地 Diff 修复方案。

## 11. `/cupertino critique` — 五透镜资深设计评审
1. 读取 `reference/08-craft-heritage-and-review.md`，先确认产品语境、目标平台、Design Thesis 与当前材料的可验证边界。
2. 依次通过 **5 大审计透镜**（1. 无障碍阻断 → 2. 平台惯例 → 3. 视觉秩序与主见 → 4. 交互宽容度与反馈 → 5. 文案一致性）逐层评审。
3. 按标准格式输出：**Summary（含评级）→ Critical → Improvements → Craft Notes → What Works（必写亮点）**，绝不为凑数过度挑刺。

## 12. `/cupertino craft` — 工作室主见与反模板化重构
1. 提炼当前产品的真实材质语境与唯一核心任务，给出清晰的 **Design Thesis**。
2. 规划紧凑的 Token 与布局方案，明确 **1 个 Signature Element（唯一记忆点）**，其余区域克制退后。
3. 执行**反默认自检**：“把这套配色、字体与布局套到另一个品类的产品上是否一样成立？”若是，则立即改写并说明为何新方案只属于当前产品；严守导航、控件与无障碍底线。

## 13. `/cupertino polish` — 出厂前像素抛光
1. 检查图标与相邻文字的光学对齐与笔画粗细统一（Web 统一 `strokeWidth={1.75}`）。
2. 统一所有列表缩进分隔线与卡片内边距对齐基线，核查可删掉的最后一个多余配饰。
3. 检查滚动穿透、吸顶边缘渐变显现时机、指针悬停与按压手感。

## 14. `/cupertino harden` — 边界、宽容度与无障碍加固
1. 为动态数据视图补全 Empty、Loading（几何匹配骨架屏）、Error（内联说明原因与解法）状态，为可撤销操作接入 Undo。
2. 用超长中英文标题、超大系统字号、极窄视口（375px）与纯键盘 Tab 导航逐一压测，加入 `truncate`、`min-w-0` 与 `focus-visible` 焦点环。
3. 验证 Light / Dark / 降低透明度 / 增强对比度 / 减弱动态效果五种状态切换均无闪烁、无对比度塌陷。
