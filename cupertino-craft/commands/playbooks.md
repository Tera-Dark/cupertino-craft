# /cupertino 指令执行剧本（Command Playbooks）

本文件定义 12 条核心指令的标准操作流程。当用户触发任一指令时，严格按对应剧本分步执行，不跳步、不泛泛而谈。

---

## 1. `/cupertino init` — 初始化产品与模式上下文
1. 识别产品的核心受众、主要任务与情感基调（克制专业 / 温润生活 / 极简工具）。
2. 从 4 种模式（`Showcase` / `Utility` / `Reading` / `Ambient`）中确定主模式，写入项目 `PRODUCT.md`。
3. 选定唯一系统强调色（Accent Tint）与字阶策略，避免后续页面风格漂移。

## 2. `/cupertino shape` — 信息架构与导航定型
1. 在写样式前先定结构：确定采用 **Split View**（工具）、**Top Bar 3-Zone**（官网/文档）还是 **Tab Bar**（移动）。
2. 明确每个视图的唯一主视觉焦点与唯一主 CTA。
3. 识别哪些区块应当用 Grouped Inset List，哪些用纯留白分割，彻底避免卡片嵌套。

## 3. `/cupertino tokenize` — 语义变量抽取
1. 扫描现有硬编码色值（`#fff`, `bg-slate-900`, `text-gray-500`）。
2. 映射至 `templates/tokens.css` 中的语义变量（Canvas / Surface / Elevated / Label 4 级 / Separator / Accent）。
3. 验证 Light 与 Dark 双态下的对比度与抬升亮度阶梯。

## 4. `/cupertino clarify` — Clarity 提纯降噪
1. 删除一切无实际功能的图标、假状态点、冗余装饰边框和胶囊徽章墙。
2. 将嵌套卡片拍平为单一层级，用 `24px–40px` 留白或 1px 缩进分隔线替代框线。
3. 将按钮与提示文案压缩 30%~50%，只保留直白动词与必要信息。

## 5. `/cupertino typeset` — 光学排版精修
1. 为所有 ≥24px 标题施加负字距（`-0.02em` ~ `-0.03em`）与 `text-wrap: balance`。
2. 检查正文行宽是否控制在 `60–68ch`，中文行高是否达到 `1.6–1.65`。
3. 为全部数字、日期、统计指标添加 `tabular-nums`，并剔除多余字重。

## 6. `/cupertino depth` — 材质、圆角与层级校准
1. 对全页所有嵌套容器执行 `r_inner = max(0, r_outer - padding)` 校验并修正。
2. 确保非浮层卡片只使用"极浅底色差"或"1px 发丝线"之一，移除厚重投影。
3. 为顶栏/侧栏/浮层配置正确的 Vibrancy 档位（`saturate(180%) blur(20px)` + 1px 高光边）。

## 7. `/cupertino spring` — 物理弹簧动效接入
1. 将僵硬的 `linear` 或慢速 `ease-in-out` 替换为 Apple Snappy / Smooth 弹簧曲线。
2. 为按钮加入 `active:scale-[0.98]` 物理按压感，为分段控件加入共享滑块过渡。
3. 确认仅动画 `transform / opacity`，且保留 `prefers-reduced-motion` 回退。

## 8. `/cupertino colorize` — 克制色彩与暗色校准
1. 检查全页颜色分布是否贴合 60-30-10（移除刺眼的多彩装饰卡片与紫蓝渐变）。
2. 收敛交互主色至唯一 Accent Tint，并核验暗黑模式下 Accent 明度是否上调（如 `#0071E3` → `#0A84FF`）。
3. 核验所有状态色是否配有文字或图标说明。

## 9. `/cupertino audit` — 28 条确定性代码审计
1. 逐条对照 `reference/06-anti-slop-detectors.md` 扫描目标文件。
2. 按严重级别输出诊断报告：
   - **P0 阻断**：对比度失败、暗色失效、卡片套卡片、胶囊墙、装饰呼吸点、左侧粗彩条
   - **P1 严重**：同心圆角失配、缺少 `tabular-nums`、热区过小、导航折行
   - **P2 打磨**：字距微调、孤字平衡、文案精炼
3. 直接给出可落地的 Diff 修复方案，征得确认或直接执行修复。

## 10. `/cupertino critique` — 四维苹果味设计评审
从 **Clarity（清晰）**、**Deference（顺从）**、**Depth（纵深）**、**Craft（工艺）** 四个维度逐项诊断界面当前最突出的 3 个"非苹果感"破绽，并按影响度排序给出重构优先级。

## 11. `/cupertino polish` — 出厂前像素抛光
1. 检查图标与相邻文字的光学对齐与笔画粗细统一（统一使用 `strokeWidth={1.75}`）。
2. 统一所有列表缩进分隔线与卡片内边距对齐基线。
3. 检查滚动穿透、吸顶阴影显现时机与 hover 响应手感。

## 12. `/cupertino harden` — 边界与无障碍加固
1. 为动态数据视图补全 Empty、Loading（几何匹配骨架屏）、Error 状态。
2. 用超长中英文标题、极窄视口（375px）与键盘 Tab 导航逐一压测，加入 `truncate` 与 `focus-visible` 焦点环。
3. 验证 Light / Dark 切换瞬间无闪烁、无残留硬编码色块。
