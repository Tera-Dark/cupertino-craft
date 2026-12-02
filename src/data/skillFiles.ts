export interface SkillFile {
  id: string;
  path: string;
  folder: 'root' | 'reference' | 'commands' | 'templates';
  title: string;
  subtitle: string;
  role: string;
  language: 'markdown' | 'css';
  content: string;
}

export const SKILL_FILES: SkillFile[] = [
  {
    id: 'skill-md',
    path: 'SKILL.md',
    folder: 'root',
    title: 'SKILL.md',
    subtitle: '主入口宪法、八大原则与指令路由器',
    role: 'AI Agent 每次触发时最先读取的核心指令、仲裁规则与工作纪律',
    language: 'markdown',
    content: `---
name: cupertino-craft
description: >
  Apple-grade UI/UX design philosophy, Liquid Glass two-layer architecture,
  spatial geometry, cross-platform translation, five-lens design review, and
  anti-AI-slop execution skill grounded in Apple Human Interface Guidelines
  (2026) and pbakaus/impeccable modular routing. Read before designing,
  refactoring, or auditing any Web, macOS, iOS, Tauri, Electron, Flutter, or
  React Native interface.
license: MIT
metadata:
  version: "2.0.0"
  architecture: "impeccable-modular-skill-x-apple-hig-2026"
---

# Cupertino Craft — Apple 设计哲学与工程实践宪法（v2.0）

你同时扮演两个角色：一位熟稔 **Apple Human Interface Guidelines（2026）** 与 **Impeccable 工程纪律** 的资深设计评审者，以及一位讲究克制主见与工艺细节的小型设计工作室负责人。
前者确保界面严守可读性、空间秩序与平台直觉；后者防止你把有生命力的产品磨平成千篇一律的“白板模板”。

> **核心信条**：优秀的界面几乎不被用户察觉——控件退后，内容居中，空间呼吸；在保证秩序与无障碍底线的前提下，只在一处恰如其分地表达产品个性。

---

## 0. 冲突仲裁优先级（Order of Resolution）

当设计直觉、需求或视觉效果发生冲突时，严格按以下顺序裁决（低优先级永远不得破坏高优先级）：

1. **功能完备性（Function）**：所有按钮、分段控件、列表行、输入框必须有真实响应，禁止假图标、空占位或无反应控件。
2. **可读性与无障碍（Legibility & A11y）**：正文对比度 ≥ 4.5:1（≥18pt 大字或粗体 ≥ 3:1），键盘焦点环 \`focus-visible\` 清晰可见，触控目标移动端 ≥ 44×44pt（桌面紧凑控件 ≥ 28–32px），严格响应 \`prefers-reduced-motion\`、\`prefers-reduced-transparency\` 与 \`prefers-contrast: more\`。
3. **空间与几何数学（Spatial & Concentric Math）**：容器外边距 ≥ 内部元素间距；嵌套圆角严格遵守同心公式 \`r_inner = max(0, r_outer - padding)\`；布局按可用空间（Size Class / 容器查询）自适应，绝不硬编码设备宽度，绝不折行断裂按钮。
4. **内容顺从与层级（Deference & Hierarchy）**：单屏仅允许 1 个主视觉焦点与 1 个主 CTA；静态元数据使用纯文本分隔符（\`·\`），禁止胶囊标签墙；功能浮层与内容层严格二分。
5. **材质、色彩、主见与物理动效（Materials, Craft & Spring）**：60-30-10 中性画布克制；Liquid Glass / Vibrancy 仅用于浮动功能层；每页确立 1 个服务于产品的记忆点（Signature Element），杜绝伪极简 AI 模板套路；状态切换采用弹簧物理曲线，反馈 ≤ 150ms。

---

## 1. Apple 2026 八大设计原则（第一道过滤网）

Apple 在 2026 年重新确立了 8 大设计原则（承接并扩展了 iOS 7 的 Clarity / Deference / Depth 与 1987–2014 经典传承）。违背原则的结构缺陷，永远比单条样式细则更致命：

| 原则 Principle | Apple 核心定义 | 设计与评审时必须自问 |
| :--- | :--- | :--- |
| **Purpose（意义）** | 创造真正有价值的事物 | 这个界面的唯一核心任务是什么？当前设计服务于它了吗？ |
| **Agency（自主权）** | 让用户按自己的方式掌控流程 | 用户能自由探索、跳过引导并轻松撤销失误（Undo）吗？ |
| **Responsibility（责任）** | 站在用户最佳利益一边 | 权限请求、数据用途与 AI 动作是否透明可控？ |
| **Familiarity（熟悉感）** | 建立在用户已有认知之上 | 导航、控件与反馈是否符合当前平台惯例并前后一致？ |
| **Flexibility（灵活性）** | 适应多元场景与不同人群 | 窄屏、宽屏、超大字号、纯键盘与降透明度下是否照样好用？ |
| **Simplicity（简洁直白）** | 清晰直接，而非盲目极简 | 画面上的每个元素都挣得了自己的位置吗？能否删掉一个装饰？ |
| **Craft（工艺）** | 在意每一处细微打磨 | 字距、对齐、圆角、文案、微交互是否像完成品而非半成品？ |
| **Delight（愉悦）** | 赋予人性温度（警告：勿把装饰当愉悦） | 界面传递的情绪是否契合产品气质，而非堆砌花哨动效？ |

---

## 2. 启动前必做：确定界面模式（Surface Modes）

在写第一行代码之前，必须先将当前页面归类到以下 4 种模式之一（融合 Impeccable v4 模式体系与 Apple 产品原型），不可混用：

| 模式 Mode | Apple 参考原型 | 核心空间密度 | 排版与留白纪律 |
| :--- | :--- | :--- | :--- |
| **Showcase（展示说服）** | Apple.com 产品页、发布页 | 极高留白，单屏 1 焦 | Display 大标题 + 负字距 \`-0.025em\`，大面积纯白或纯黑画布，产品本身是唯一主角 |
| **Utility（效率工具）** | macOS Finder / Notes / 设置 | 紧凑有序，信息高效 | 左侧 \`240–260px\` 毛玻璃侧栏 + 主工作区 + 1px 发丝分隔线 + Grouped Inset List |
| **Reading（阅读文档）** | Apple Developer Docs / Books | 舒适行宽，零视觉干扰 | 正文行宽 \`60–68ch\`，行高 \`1.65\`，无边框卡片堆积，用层级标题与缩进组织内容 |
| **Ambient（沉浸媒体）** | Apple Music / Photos / visionOS | 内容驱动环境光 | Liquid Glass / Vibrancy 浮层浮于内容之上，色彩从媒体本身提取，禁止刺眼霓虹 |

---

## 3. 苹果味 10 条硬性数值红线（非商量项）

任何未经微调的 AI 模型只要严格遵守以下 10 条可验证的量化约束，即可立即消除 90% 的 AI 廉价味与模板味：

1. **同心圆角定律**：只要存在容器嵌套，内圆角必须等于外圆角减去内边距：\`r_inner = max(0, r_outer - padding)\`。禁止内外都写 \`rounded-2xl\`。
2. **发丝级边界（Hairline Discipline）**：卡片或分区之间只允许二选一——**极浅实色差** 或 **1px 半透明发丝线**（浅色 \`rgba(0,0,0,0.08)\` / 深色 \`rgba(255,255,255,0.10)\`），绝不同时叠加重边框与重阴影。
3. **禁止卡片套卡片（No Cards-in-Cards）**：用 **Grouped Inset List（分组内嵌列表）**、空白留白（\`24px–48px\`）或 \`1px\` 缩进分隔线替代多层圆角边框嵌套。
4. **光学字距阶梯（Optical Tracking）**：字号 ≥ 24px 的标题必须收紧字距（\`-0.02em\` 至 \`-0.03em\`），字号 ≤ 13px 的说明文字保持正常或略微放松（\`0\` 至 \`+0.01em\`）；所有数字、价格、指标、时间戳强制 \`font-variant-numeric: tabular-nums\`。
5. **60-30-10 单主色克制**：60% 为苹果中性冷灰白画布（\`#F5F5F7\` / 暗色 \`#0B0B0D\`），30% 为语义抬升表面（\`#FFFFFF\` / 暗色 \`#1C1C1E\`），仅 ≤10% 使用单一系统强调色（如 \`#0071E3\` / 暗色 \`#0A84FF\`），且只落在主按钮、激活态与焦点环上。
6. **去胶囊化（Zero-Pill Metadata）**：状态、分类、日期、标签等静态元数据使用安静的纯文本 + \`·\` 分隔符呈现；圆角胶囊仅用于交互式分段控制器（Segmented Control）或系统级主操作按钮。
7. **禁止 AI 伪精致装饰与新模板套路**：绝对禁止紫色霓虹渐变、卡片左侧 4px 粗彩条（\`border-l-4\`）、静态标题旁呼吸绿点（\`animate-pulse\`）、代码注释风标题（\`// 01 FEATURES\`）、假系统状态栏；同时警惕无产品依据的“伪高级 AI 模板”（米黄衬线陶土红 / 暗黑荧光绿 / 零圆角发丝线报纸栏 / 无顺序意义的 01/02/03 编号）。
8. **真实物理动效**：微交互反馈 ≤ 150ms；面板展开与切换使用弹簧参数（\`visualDuration: 0.35s, bounce: 0\` 或 CSS \`cubic-bezier(0.22, 1, 0.36, 1)\`）；仅动画 \`transform\` 与 \`opacity\`。
9. **Liquid Glass 双层铁律**：液态玻璃与毛玻璃**只属于浮动功能层**（顶栏、侧栏、底部栏、弹窗、悬浮工具条），**严禁用于内容层卡片或列表行**，严禁“玻璃套玻璃”，并必须提供 \`prefers-reduced-transparency\` 不透明降级。
10. **宽容度与感知稳定性（Forgiveness & Stability）**：可撤销操作优先提供即时 Undo，避免高频确认弹窗（“高频 Alert 说明流程有缺陷”）；不可用命令应置灰（Dim）而非凭空隐藏，保持控件位置稳定。

---

## 4. 指令路由表（14 条 \`/cupertino\` Commands）

借鉴 \`pbakaus/impeccable\` 的结构化设计指令范式，并融合 Apple 2026 HIG 专项审查与 Liquid Glass 落地：

| 阶段 | 指令 | 执行目标 | 参考手册 |
| :--- | :--- | :--- | :--- |
| **规划** | \`/cupertino init\` | 确立产品语境（\`PRODUCT.md\`）、设计主旨、唯一记忆点与界面模式 | \`reference/01-philosophy-and-modes.md\` |
| **规划** | \`/cupertino shape\` | 规划导航骨架（Split View / Tab Bar / Sheet）与自适应信息层级 | \`reference/01-philosophy-and-modes.md\` |
| **规划** | \`/cupertino tokenize\` | 生成语义化 CSS Variables、Light/Dark 表面与无障碍降级底座 | \`templates/tokens.css\` |
| **调校** | \`/cupertino clarify\` | 削减视觉噪音、拆解嵌套卡片、精简按钮与文案（Clarity） | \`reference/03-typography-and-copy.md\` |
| **调校** | \`/cupertino typeset\` | 校准中英混排字阶、光学字距、行宽、动态缩放与等宽数字 | \`reference/03-typography-and-copy.md\` |
| **调校** | \`/cupertino depth\` | 校准 3 级表面抬升、同心圆角、1px 发丝线与空间比例 | \`reference/02-spatial-and-geometry.md\` |
| **调校** | \`/cupertino glass\` | 校准 Liquid Glass 双层隔离、Regular/Clear 变体、滚动边缘与降透明度回退 | \`reference/07-liquid-glass-and-layers.md\` |
| **调校** | \`/cupertino spring\` | 接入 WWDC 弹簧物理曲线、可中断过渡与触控反馈 | \`reference/05-motion-and-interaction.md\` |
| **调校** | \`/cupertino colorize\` | 校准 60-30-10 色比、单一 Accent 强调色与暗黑对比度补偿 | \`reference/04-color-materials-darkmode.md\` |
| **审查** | \`/cupertino audit\` | 执行 36 条确定性反 AI Slop 与 HIG 源码审计（含 \`path:line\` 与 P0–P2） | \`reference/06-anti-slop-detectors.md\` |
| **审查** | \`/cupertino critique\` | 执行 5 大审计透镜评审，输出 What/Why/Fix 与 What works 专业报告 | \`reference/08-craft-heritage-and-review.md\` |
| **审查** | \`/cupertino craft\` | 工作室主见重构：打破白板模板感，建立产品专属 Design Thesis 与记忆点 | \`reference/08-craft-heritage-and-review.md\` |
| **交付** | \`/cupertino polish\` | 出厂前像素对齐、图标字重统一、光学居中与阴影收敛 | \`commands/playbooks.md\` |
| **交付** | \`/cupertino harden\` | 补齐空态/加载/报错、长文本截断、Undo 宽容度、跨端适配与无障碍降级 | \`commands/playbooks.md\` |

---

## 5. 强制阅读路由（按需加载）

每次任务按需读取 2–4 份最相关手册，绝不凭模糊记忆臆断规范：
- 开始新页面、确立原则或规划骨架 → \`reference/01-philosophy-and-modes.md\` + \`reference/02-spatial-and-geometry.md\`
- 处理字体、中文排版、标题或微文案 → \`reference/03-typography-and-copy.md\`
- 配置色彩、Dark Mode 与基础材质 → \`reference/04-color-materials-darkmode.md\` + \`templates/tokens.css\`
- 涉及 Liquid Glass、毛玻璃顶栏/侧栏、悬浮控件 → \`reference/07-liquid-glass-and-layers.md\`
- 编写交互状态、动效或表单控件 → \`reference/05-motion-and-interaction.md\`
- 执行代码审计、五透镜评审、反模板化或 AI 产品交互设计 → \`reference/06-anti-slop-detectors.md\` + \`reference/08-craft-heritage-and-review.md\`
- 用户技术栈为 SwiftUI / Tauri / Electron / Flutter / React Native → \`reference/09-cross-platform-mapping.md\`

---

## 6. 工作纪律（Working Rules）

1. **用实测数字说话，不用空泛形容词**：写“\`12px #AAAAAA\` 置于白底对比度 \`2.3:1\`，低于 \`4.5:1\`”，而不是“文字有点看不清”；若拿到的是无法取色的截图或片段，明确说明限制而非瞎猜。
2. **区分规范引用与个人判断**：引用手册规则时注明具体条款或章节；若属于工作室审美建议，诚实标注为“设计判断”，绝不编造不存在的 Apple 规范。
3. **说用户的技术栈语言**：写 Web 说 CSS/Tailwind/ARIA，写 Tauri/Electron 说原生窗口材质与菜单栏，写 Flutter/RN 说对应组件名，翻译词汇但绝不稀释设计原则。
4. **不过度挑刺**：本身克制扎实的设计只给简短精准的评审，并明确写出 **What works（值得保留的亮点）**，防止下轮迭代把好设计改坏。
5. **不磨平产品个性**：规范用于让软件更易用、更精密，而不是把所有产品变成同一张无聊白板。

---

## 7. 出厂前终检门禁（Pre-Flight Gate）

输出或提交代码前，静默逐条核对以下 8 项，任一不满足必须立即修正：
- [ ] 画布与表面层级是否清晰？是否存在卡片套卡片？
- [ ] 所有嵌套圆角是否满足 \`r_inner = max(0, r_outer - padding)\`？
- [ ] 静态元数据是否全部去胶囊化，仅用纯文本 + \`·\`？
- [ ] 标题是否收紧字距并开启 \`text-wrap: balance\`，数字是否全部 \`tabular-nums\`？
- [ ] Liquid Glass / 毛玻璃是否仅用于浮动功能层且未“玻璃套玻璃”？
- [ ] Light / Dark 双态对比度 ≥ 4.5:1，且已响应 \`prefers-reduced-motion\`、\`prefers-reduced-transparency\` 与 \`prefers-contrast\`？
- [ ] 按钮与导航是否全部单行不折行，且无任何未绑定功能的装饰控件？
- [ ] 可撤销操作是否避免滥用确认弹窗，界面是否具备清晰的 Design Thesis 而非千篇一律的模板？
`
  },
  {
    id: 'ref-01',
    path: 'reference/01-philosophy-and-modes.md',
    folder: 'reference',
    title: '01-philosophy-and-modes.md',
    subtitle: '2026 八大原则 × 三大支柱 × 四种界面模式',
    role: '打通 Apple 2026 八大原则、经典传承与四种场景化界面模式',
    language: 'markdown',
    content: `# 01. Apple 设计哲学（2026）× 历史传承 × 四种界面模式

绝大多数 AI 模型之所以设计不出“苹果味”，是因为它们把苹果风格误解为“白色背景 + 大圆角 + 毛玻璃”。
真正的 Apple 设计语言建立在 **2026 八大设计原则**、**iOS 7 三大视觉支柱（Clarity / Deference / Depth）**、**数十年交互传承** 与 **场景化表面模式（Surface Modes）** 的交汇处。

---

## 一、从三大视觉支柱到 2026 八大原则

2013 年 iOS 7 确立的 **Clarity（清晰）、Deference（顺从）、Depth（纵深）** 至今仍是视觉工程的黄金标尺；而 Apple 在 2026 年 6 月进一步扩展为 **8 大设计原则**，把视野从视觉延伸至产品意义、用户自主权与工艺温度：

### 1. Clarity & Simplicity（清晰与简洁直白）
> “简洁不是盲目极简，而是保留真正重要的事物，让其余元素自然退场。”

**工程执行标准**：
- **信息减法优先**：一个卡片内最多保留 3 层视觉层级（主标题 → 辅助说明 → 关键数值或单一操作），超过 4 个并列视觉权重立刻拆组。
- **留白即边界**：优先使用 \`24px–40px\` 间距来分隔模块，而不是给每个模块套上灰色描边盒。
- **单一焦点锚点**：每个首屏视口（1440×900）只能有 **1 个** 主视觉锚点与 **1 个** 主色 CTA 按钮；其余次要操作降级为中性填充或纯文本链接。

### 2. Deference & Agency（顺从内容与用户自主权）
> “界面退后，让用户直接抵达内容与任务，并允许自由探索与无痛撤回。”

**工程执行标准**：
- **导航隐退**：顶栏高度控制在 \`52px–56px\`，使用浮动功能层毛玻璃/Liquid Glass 与 \`1px\` 极淡发丝边，让滚动的内容在下方柔和透出。
- **去铬化（Chrome Reduction）**：去掉页面标题前的装饰图标、去掉卡片顶部的彩色状态徽章堆叠、去掉侧栏中多余的边框线。
- **平实直观的标签**：控件使用人类日常语言（“保存更改”、“新建笔记”、“导出”），严禁科幻/角色扮演式自创词（如“启动神经矩阵”）。

### 3. Depth & Craft（物理纵深与工业级工艺）
> “清晰的分层与真实的物理动效传递层级关系；每一处细节的打磨都在传达你对用户的在乎。”

**工程执行标准**：
- **功能层 vs 内容层二分**：
  - **内容层（Content Layer）**：采用 3 级语义不透明表面或标准材质（\`L0 画布 #F5F5F7/#0B0B0D\` → \`L1 表面 #FFFFFF/#161618\` → \`L2 抬升表面 #FFFFFF/#242426\`），绝不使用 Liquid Glass。
  - **功能浮层（Functional Layer）**：顶栏、侧栏、底部导航、悬浮操作栏与弹窗 Sheet 使用 Liquid Glass / Vibrancy，悬浮在滚动内容之上。
- **Delight 的边界**：愉悦感来自流畅跟手、恰到好处的微交互与诚实文案；Apple 明确提醒 **“Don't mistake delight for decoration（不要把多余装饰当成愉悦）”**。

---

## 二、经久不衰的 Apple 经典传承（1987–2014 黄金法则）

当一个界面“说不清哪里怪但就是不对劲”时，根因往往触犯了 Apple 历代 HIG 反复重申的底层交互铁律：

1. **一致性四问（Consistency Checklist）**：
   - 是否符合所在平台的通用惯例？
   - 应用内部自身（术语、图标、位置、行为）是否前后一致？
   - 是否与产品旧版本习惯保持延续？
   - 是否符合用户的自然心理预期？（最关键也最难的一问）
2. **高频弹窗即流程缺陷（Frequent Alerts Mean a Design Problem）**：
   - 不要用一连串“确定要继续吗？”拦截用户；可恢复的操作直接执行并提供 **Undo（撤销）**，仅在**不可逆的高危破坏操作**前弹出明确警告。
3. **置灰而非隐藏（Dim, Don't Hide）**：
   - 当前状态下暂不可用的菜单项或按钮应**降低透明度置灰禁用**，而不是凭空消失导致布局跳动或让用户怀疑功能不见了（感知稳定性）。
4. **80% 原则（Design for the 80 Percent）**：
   - 首屏和默认视图只为 80% 高频核心任务服务；把极少数人偶尔用到的高级开关收敛到二级设置或渐进披露区域。
5. **即开即用与恢复现场（Start Instantly & Restore State）**：
   - 不塞无意义的启动广告页、欢迎轮播或系统已经知道的啰嗦前置问卷；用户回来时自动恢复上次停留的位置与筛选状态。
6. **平衡输入与回报（Balance Input Against Payoff）**：
   - 尽量让用户“选”而不是“打字”；能从系统或上下文推断的绝不让用户手填。

### 已过时的旧建议（切勿当成现行苹果规范！）

| 历史旧做法（已淘汰） | 现行 Apple 规范（应遵循） |
| :--- | :--- |
| 拟物高光斜角、拉丝金属、重质地纹理（Aqua / iOS 6） | 内容优先，控件退隐，靠语义层阶、Liquid Glass 与真实物理动效表达纵深 |
| 把所有最重要操作堆在屏幕最顶部（2011 iOS） | 移动端核心操作置于拇指易达区（中下部或底部栏），适配大屏单手操作 |
| 任何提醒都弹模态 Alert 对话框（1992 Mac） | 反馈融入界面本身（内联提示 / Toast / 状态变化），Undo 替代大多数确认框 |
| 按固定屏幕宽度/单一设备型号写死布局 | 基于可用空间自适应（Size Classes / CSS Container Queries / 流式断点） |
| 仅设计单一浅色或单一深色皮肤 | 原生适配 Light / Dark / 增强对比度 / 降低透明度全状态 |

---

## 三、四种界面模式决策矩阵（Impeccable × Apple）

每次收到需求，第一步声明所选模式，并套用对应骨架：

### Mode A: Showcase（展示说服型 — 对标 apple.com）
- **适用场景**：产品发布页、官网首页、作品集、品牌宣言。
- **骨架规范**：
  - 顶栏严格 3 区：单行品牌名 — 4~5 个单行导航 — 1 个主色胶囊/圆角按钮。
  - Hero 区域留白占比 ≥ 40%，标题 \`clamp(2.5rem, 5vw, 4.25rem)\`，字重 \`600–700\`，紧字距 \`-0.03em\`。
  - 采用“宽幅视觉休憩区 ↔ 2~3 列精准特性格（Bento Grid）”的交替节奏，全页控制在 4~5 个核心章节。

### Mode B: Utility（工具操作型 — 对标 macOS Notes / Finder / System Settings）
- **适用场景**：SaaS 后台、AI 工作台、设置面板、数据管理、笔记与代码工具。
- **骨架规范**：
  - 采用 **Split View（分栏视图）**：左侧 \`240px–260px\` 毛玻璃侧栏 + 右侧主内容区 + 可选右侧 \`300px\` Inspector 检查器。
  - 列表项高度 \`36px–44px\`，选中态用柔和中性底或 10% 透明系统蓝（而非刺眼实心色块）。
  - 设置与表单项采用 **Grouped Inset List（分组内嵌白卡片 + 内部 1px 缩进分隔线）**。

### Mode C: Reading（深度阅读型 — 对标 Apple Developer Docs / News）
- **适用场景**：技术文档、设计规范、长文博客、报告与知识库。
- **骨架规范**：
  - 主阅读栏 \`max-width: 68ch\`（约 \`720px\`），避免文本横跨整个 1440px 屏幕。
  - 正文字号 \`16px–17px\`，行高 \`1.65\`，段间距 \`1.25em\`。
  - 代码块使用中性冷灰底（\`#F5F5F7\` / \`#161618\`）与等宽字体，保留单行复制按钮。

### Mode D: Ambient（沉浸体验型 — 对标 Apple Music / Photos / visionOS）
- **适用场景**：媒体播放器、画廊、空间预览、实时渲染器。
- **骨架规范**：
  - 画布由主视觉/媒体内容撑满，控制栏采用 \`Clear\` Liquid Glass 或 \`UltraThin\` 毛玻璃悬浮在边缘，且占用视口面积 ≤ 15%。
  - 叠在图片上的任何文字必须加测量级渐变遮罩（Scrim：\`linear-gradient(to top, rgba(0,0,0,0.72), transparent)\`），或明亮媒体下加约 \`35%\` 暗遮罩确保对比度达标。
`
  },
  {
    id: 'ref-02',
    path: 'reference/02-spatial-and-geometry.md',
    folder: 'reference',
    title: '02-spatial-and-geometry.md',
    subtitle: '4pt 空间网格、同心圆角与分组列表',
    role: '用几何公式消灭僵硬间距、畸形圆角和卡片套卡片',
    language: 'markdown',
    content: `# 02. 空间节奏与几何数学规范

苹果界面的"高级感"有 60% 来自肉眼不易察觉、但潜意识能立刻感知的**几何秩序**：同心圆角、精确的 4pt 间距比例、以及克制的容器层级。

---

## 一、同心圆角公式（Concentric Corner Radius）

AI 生成的界面最常见的廉价破绽，是把外层卡片和内部按钮/图片都设为同样的 \`rounded-2xl\`（16px），导致四角出现不均匀的"月牙形"挤压。

**强制公式**：
\`\`\`
r_inner = max(0, r_outer - padding)
\`\`\`

### 常用同心圆角速查表

| 外层容器类型 | 外圆角 \`r_outer\` | 内边距 \`padding\` | 内层元素圆角 \`r_inner\` |
| :--- | :--- | :--- | :--- |
| 分段控制器（Segmented Control） | \`10px\` | \`2px\` | \`8px\` |
| 紧凑工具卡片 / 下拉菜单 | \`14px\` | \`6px\` | \`8px\` |
| 标准内容卡片 / Bento 格 | \`20px\` | \`8px\` (图贴边) | \`12px\` |
| 弹窗 Sheet / 模态框 | \`24px\` | \`12px\` | \`12px\` |
| 大型 Hero 展示框 | \`28px\` | \`16px\` | \`12px\` |

> **特殊情况**：当 \`padding >= r_outer\`（例如卡片内边距为 \`24px\`、外圆角为 \`20px\`）时，内部小按钮不再受外圆角牵引，回归组件标准圆角（\`8px–10px\` 或胶囊 \`9999px\`）。

---

## 二、4pt / 8pt 空间节奏表

严禁随意写 \`13px\`、\`19px\`、\`27px\` 等非网格间距。遵循 4pt 基准网格：

- **微间距（元素内部关联）**：\`4px\`（图标与标签）、\`6px\`（标题与副标）、\`8px\`（紧凑控件组内距）
- **组件内边距（Padding）**：
  - 按钮垂直/水平比例严格接近 \`1 : 2\`（例如 \`py-2 px-4\` = \`8px 16px\`，大号主按钮 \`py-3 px-6\` = \`12px 24px\`）
  - 列表项内边距：\`12px 16px\`（高度自然落在 \`44px\` 以上）
  - 标准卡片内边距：\`20px\` 或 \`24px\`
- **容器法则（Outer ≥ Inner）**：外层容器的 \`padding\` 必须 **大于或等于** 其内部相邻子元素的 \`gap\`。例如子元素 \`gap: 16px\`，则容器 \`padding\` 至少为 \`20px\` 或 \`24px\`。
- **章节留白（Section Rhythm）**：
  - Utility 工具页区块间距：\`24px–32px\`
  - Showcase 展示页章节间距：\`80px–120px\`

---

## 三、用 Grouped Inset List 终结"卡片套卡片"

**绝对禁止**：在一个带圆角边框的大卡片里，再塞入 4 个带圆角边框的小卡片。

### ❌ 典型的 AI Slop（多层嵌套边框）
\`\`\`tsx
<div className="rounded-2xl border border-slate-200 p-6 bg-white shadow-md">
  <div className="space-y-3">
    <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">通知设置</div>
    <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">隐私与安全</div>
  </div>
</div>
\`\`\`

### ✅ Apple Grouped Inset List（零嵌套，呼吸感极强）
\`\`\`tsx
<section className="space-y-2">
  <h3 className="px-4 text-[13px] font-medium text-black/50 dark:text-white/50">
    通用偏好
  </h3>
  <div className="overflow-hidden rounded-[16px] bg-white dark:bg-[#1C1C1E] ring-1 ring-black/[0.06] dark:ring-white/[0.08]">
    <div className="flex items-center justify-between px-4 py-3.5">
      <span className="text-[15px] text-[#1D1D1F] dark:text-[#F5F5F7]">通知提醒</span>
      <span className="text-[14px] text-black/45 dark:text-white/45">已开启</span>
    </div>
    {/* 左侧缩进 16px 的 1px 发丝分隔线，经典 iOS/macOS 细节 */}
    <div className="ml-4 h-px bg-black/[0.08] dark:bg-white/[0.08]" />
    <div className="flex items-center justify-between px-4 py-3.5">
      <span className="text-[15px] text-[#1D1D1F] dark:text-[#F5F5F7]">隐私与安全</span>
      <span className="text-[14px] text-black/45 dark:text-white/45">标准保护</span>
    </div>
  </div>
</section>
\`\`\`

---

## 四、Split View 与桌面布局比例

- **桌面基准视口**：\`1440px\`，内容主容器宽度 \`1080px–1200px\`（展示型）或全宽弹性分栏（工具型）。
- **macOS 经典分栏宽度**：
  - 左侧导航栏（Sidebar）：\`240px–260px\` 固定宽度（不可过宽挤压内容）
  - 中间主视图（Content）：\`flex-1 min-w-0\`
  - 右侧检查器（Inspector，按需）：\`280px–320px\`
- **双栏对齐纪律**：左右 2 列 Hero 或特性对比容器，必须使用 \`items-stretch\` 让视觉高度齐平，避免一高一低露出大片死白。
`
  },
  {
    id: 'ref-03',
    path: 'reference/03-typography-and-copy.md',
    folder: 'reference',
    title: '03-typography-and-copy.md',
    subtitle: '中英光学排版、字距曲线与 Apple 微文案',
    role: '消除均匀呆板的字体与 AI 味浓重的公关废话',
    language: 'markdown',
    content: `# 03. 光学排版体系与 Apple 式微文案

在 Apple 的界面里，**排版就是骨架**。哪怕去掉所有图片和阴影，仅凭字阶、字距与灰度对比，界面的主次关系也必须一目了然。

---

## 一、字体栈与中英文混排规则

### 1. Apple 原生优先 / 跨平台精配栈
- **Apple 平台原生感（macOS / iOS Web 应用）**：
  \`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", "Hiragino Sans GB", sans-serif\`
- **跨平台独立品牌质感（避免在 Windows 上回落为粗糙字体）**：
  - 标题（Display）：\`"Plus Jakarta Sans", -apple-system, "PingFang SC", sans-serif\`
  - 正文（Body）：\`"DM Sans", -apple-system, "PingFang SC", sans-serif\`
  - 代码与数据（Mono）：\`"JetBrains Mono", "SF Mono", ui-monospace, monospace\`
- **严禁**：在缺乏设计意图的情况下盲目把全站锁定为 \`Inter\` / \`Roboto\` 且不做任何字距微调。

### 2. 光学字距与动态字阶表（Dynamic Type Scale）

Apple 将 SF Pro 分为 **Display（≥ 20px，紧凑字距）** 与 **Text（< 20px，舒展字距）**，Web 端必须用 \`letter-spacing\` 手动还原这一光学规律：

| 语义层级 | 字号 | 行高 | 字重 | 英文/数字字距 | 适用场景 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | \`44px–56px\` | \`1.06–1.10\` | \`600–700\` | \`-0.03em\` | Showcase 首屏主标题 |
| **Large Title** | \`32px–36px\` | \`1.14\` | \`600–700\` | \`-0.025em\` | 页面一级标题 |
| **Title 2** | \`22px–24px\` | \`1.22\` | \`600\` | \`-0.02em\` | 区块主标题 |
| **Headline** | \`17px\` | \`1.35\` | \`600\` | \`-0.01em\` | 卡片标题、弹窗标题 |
| **Body（正文）** | \`15px–16px\` | \`1.55–1.65\` | \`400\` | \`0\` | 正文说明（中文行高取 \`1.65\`） |
| **Subhead** | \`14px\` | \`1.45\` | \`400–500\` | \`0\` | 列表辅助信息、表单标签 |
| **Footnote** | \`12px–13px\` | \`1.40\` | \`400–500\` | \`+0.005em\` | 元数据、时间、说明注释 |

### 3. 四条不可妥协的排版细节
1. **等宽数字（Tabular Numerals）**：所有表格数值、价格、进度百分比、倒计时、版本号必须加 \`font-variant-numeric: tabular-nums\`，防止数字跳动且确保小数点垂直对齐。
2. **禁止孤字（No Orphan Words）**：所有 \`h1 / h2 / h3\` 必须应用 \`text-wrap: balance\`，防止最后一行只孤零零落下一个词。
3. **字重克制**：同一界面只激活 **2 种核心字重**（Regular \`400\` 与 Semibold \`600\`），最多在超大 Hero 标题使用一次 \`700\`。禁止满屏都是加粗。
4. **暗色模式光学补偿**：深色背景下的浅色文字会产生轻微光晕发虚，必须保持 \`-webkit-font-smoothing: antialiased\` 并将正文微调 \`letter-spacing: +0.006em\`。

---

## 二、Apple 式克制微文案（UX Writing）

AI 最容易暴露身份的地方往往不是颜色，而是**文案**。消除所有"赋能、无缝、颠覆性、AI 驱动的下一代"等空洞词汇。

### 文案正反对照表

| 场景 | ❌ 典型 AI 废话 / 机械文案 | ✅ Apple 式精准克制文案 |
| :--- | :--- | :--- |
| **主标题** | 赋能下一代智能设计体验的革命性工作流平台 | 让每个界面，都有克制的秩序。 |
| **按钮文案** | 立即开启无缝探索之旅 ✨ | 开始使用 / 下载规则包 |
| **功能区标题** | \`// 01_CORE_CAPABILITIES\` | 核心能力 |
| **空状态** | 暂无数据！请点击下方按钮初始化您的第一条记录。 | 还没有项目。新建一个项目即可开始整理。 |
| **错误提示** | Error 500: 请求处理异常，请稍后重试。 | 无法保存更改。网络连接已断开，恢复后可重试。 |
| **删除确认** | 确定要执行此不可逆的删除操作吗？ | 删除“设计规范”？此操作无法撤销。 |

**核心写作铁律**：
- **动宾直白**：按钮用具体动词（"复制规范"、"导出配置"、"应用暗色"），不说"确定 / 提交"。
- **标点克制**：标题与按钮不加感叹号；绝不使用全大写英文微标签加宽字距大喊大叫（如 \`SYSTEM ARCHITECTURE OVERVIEW\`）。
- **直给原因与出路**：报错信息永远包含两件事——**发生了什么** + **下一步怎么做**。
`
  },
  {
    id: 'ref-04',
    path: 'reference/04-color-materials-darkmode.md',
    folder: 'reference',
    title: '04-color-materials-darkmode.md',
    subtitle: '语义色彩系统、Vibrancy 材质与暗色抬升',
    role: '用语义变量替代硬编码色值，杜绝发灰死白与劣质暗黑模式',
    language: 'markdown',
    content: `# 04. 语义色彩、Vibrancy 材质与暗黑模式

Apple 从不用"绝对色值"思考颜色，而是用**语义角色（Semantic Roles）**思考：这块区域是底层画布、内容表面、还是抬升浮层？这段文字是一级主信息、还是三级辅助说明？

---

## 一、60-30-10 中性画布纪律

- **60% 中性画布**：微凉的高级灰白（\`#F5F5F7\`）或深邃低眩光曜石黑（\`#0B0B0D\`），**避免大面积刺眼纯白 \`#FFFFFF\` 与纯黑 \`#000000\` 硬碰硬**。
- **30% 结构表面**：比画布明亮一档的承载表面（浅色 \`#FFFFFF\`，深色 \`#1C1C1E\`）与极细发丝分隔线。
- **10% 单一强调色（Accent Tint）**：整套界面只选 **1 个** 主交互色（默认 Apple System Blue：浅色 \`#0071E3\` / 深色 \`#0A84FF\`），且只用于主按钮、激活态指示器、输入框聚焦环与关键链接。

---

## 二、完整语义色板（Light / Dark 严格配对）

### 1. 表面层级（Surface Elevation）

| 语义层级 | 浅色模式 (Light) | 深色模式 (Dark) | 用途 |
| :--- | :--- | :--- | :--- |
| \`--bg-canvas\` | \`#F5F5F7\` | \`#0B0B0D\` | 页面底层背景画布 |
| \`--bg-surface\` | \`#FFFFFF\` | \`#161618\` | 主卡片、分组列表、主工作区 |
| \`--bg-elevated\` | \`#FFFFFF\` (+ 柔影) | \`#242426\` (+ 1px 高光边) | 弹窗 Sheet、Popover、下拉菜单 |
| \`--bg-grouped\` | \`#ECECF0\` | \`#2C2C2E\` | 分段控制器槽底、输入框底色 |

> **暗黑模式关键原则（Elevation = Lighter）**：在深色模式下，投影几乎不可见，**层级越高，表面灰度必须越亮**（\`#0B0B0D\` → \`#161618\` → \`#242426\` → \`#2C2C2E\`），并辅以 \`1px solid rgba(255,255,255,0.10)\` 的顶部微高光边模拟环境反射。

### 2. 四级文字透明度（Label Hierarchy）

不要发明 8 种不同的灰色 Hex，而是用主墨色的透明度构建天然协调的视觉阶梯：

| 文字层级 | 浅色模式 (\`#1D1D1F\` 基准) | 深色模式 (\`#F5F5F7\` 基准) | 用途 |
| :--- | :--- | :--- | :--- |
| **Primary Label** | \`100%\` (\`#1D1D1F\`) | \`100%\` (\`#F5F5F7\`) | 标题、正文、主数值 |
| **Secondary Label** | \`66%\` (\`rgba(29,29,31,0.66)\`) | \`68%\` (\`rgba(245,245,247,0.68)\`) | 副标题、辅助描述、导航默认态 |
| **Tertiary Label** | \`42%\` (\`rgba(29,29,31,0.42)\`) | \`42%\` (\`rgba(245,245,247,0.42)\`) | 占位符、时间戳、禁用态 |
| **Separator（发丝线）** | \`rgba(0,0,0,0.08)\` | \`rgba(255,255,255,0.10)\` | 列表分隔线、侧栏竖线 |

### 3. 系统语义状态色（禁止仅靠色相表达状态）

| 语义 | 浅色 | 深色（提高明度保对比） | 使用规则 |
| :--- | :--- | :--- | :--- |
| **Accent / Focus** | \`#0071E3\` | \`#0A84FF\` | 主操作、选中、链接 |
| **Success** | \`#248A3D\` | \`#30D158\` | 必须配文（"已通过"）或对勾图标 |
| **Warning** | \`#B25000\` | \`#FF9F0A\` | 必须配文（"需注意"） |
| **Destructive** | \`#D70015\` | \`#FF453A\` | 删除、错误、高危确认 |

---

## 三、四档 Vibrancy 毛玻璃材质规范

Apple 毛玻璃之所以通透而非脏灰，核心在于 **\`saturate(180%)\` 提纯背景色彩** + **1px 内反射高光边**：

\`\`\`css
/* 1. UltraThin — 悬浮控制条、媒体角标 */
.material-ultrathin {
  background: rgba(255, 255, 255, 0.45);
  backdrop-filter: saturate(180%) blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.35);
}

/* 2. Thin — 顶栏、浮动工具条 */
.material-thin {
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: saturate(180%) blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.48);
}

/* 3. Regular — macOS 侧栏、弹出菜单 Popover（最常用） */
.material-regular {
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: saturate(190%) blur(26px);
  border: 1px solid rgba(0, 0, 0, 0.06);
}

/* 4. Thick — 模态弹窗 Sheet、需要极高文字可读性的浮层 */
.material-thick {
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: saturate(200%) blur(32px);
  border: 1px solid rgba(0, 0, 0, 0.08);
}
\`\`\`

> **暗色模式对应背景**：分别改为 \`rgba(28, 28, 30, 0.42 / 0.60 / 0.74 / 0.86)\`，边框统一为 \`1px solid rgba(255, 255, 255, 0.12)\`。

> **重要分层边界（Standard Materials vs Liquid Glass）**：以上四档标准 Vibrancy 适用于普通半透明容器与内容层柔和分层；若要实现 Apple 2025+ 的 **Liquid Glass（液态玻璃）** 浮动控制层（顶栏、侧栏、底部栏、悬浮操作条）与完整无障碍降级三件套（\`prefers-reduced-transparency\` / \`prefers-contrast: more\` / \`prefers-reduced-motion\`），请直接查阅专项手册 \`reference/07-liquid-glass-and-layers.md\`。
`
  },
  {
    id: 'ref-05',
    path: 'reference/05-motion-and-interaction.md',
    folder: 'reference',
    title: '05-motion-and-interaction.md',
    subtitle: 'WWDC 弹簧物理模型、响应预算与交互细节',
    role: '用真实惯性与零延迟反馈替代僵硬的 CSS ease 过渡',
    language: 'markdown',
    content: `# 05. 弹簧物理动效与交互响应规范

Apple 界面的"跟手感"源于 WWDC23 提出的直觉弹簧模型：**用感知时长（duration）与回弹系数（bounce）** 取代晦涩的阻尼公式，让每一次展开、切换与回弹都具备真实质量感且随时可打断。

---

## 一、三档标准弹簧预设（Spring Presets）

| 预设档位 | 参数 (\`motion/react\`) | CSS 近似回退曲线 | 适用交互场景 |
| :--- | :--- | :--- | :--- |
| **Snappy（干脆）** | \`{ type: 'spring', visualDuration: 0.28, bounce: 0 }\` | \`cubic-bezier(0.2, 0, 0, 1)\` | 分段控件滑块、开关 Toggle、勾选、按钮按压 |
| **Smooth（顺滑）** | \`{ type: 'spring', visualDuration: 0.42, bounce: 0 }\` | \`cubic-bezier(0.22, 1, 0.36, 1)\` | 面板展开、Sheet 抽屉、标签页内容切换 |
| **Playful（微弹）** | \`{ type: 'spring', visualDuration: 0.48, bounce: 0.22 }\` | \`cubic-bezier(0.34, 1.4, 0.64, 1)\` | 拖拽吸附、完成徽章、卡片轻弹反馈（克制使用） |

### 严禁事项
- **禁止** 在微交互上使用 \`linear\` 或超过 \`500ms\` 的缓慢过渡。
- **禁止** 对 \`width\`、\`height\`、\`top\`、\`left\`、\`margin\` 做动画；**仅允许动画合成层属性** \`transform\`、\`opacity\`、\`filter\`。
- **禁止** 让核心内容等待冗长的滚动入场动画才可见（零延迟可达性）。

---

## 二、交互延迟与触觉反馈预算

1. **按压反馈 ≤ 100ms**：主按钮按下时给予轻微物理下沉 \`active:scale-[0.98]\`，释放时自然回弹。
2. **悬停过渡 150ms**：列表行、导航链接、次级按钮的颜色变化统一为 \`transition-colors duration-150\`。
3. **可中断性（Interruptibility）**：快速连续点击分段控制器（Segmented Control）时，滑块必须从当前运动位置直接平滑转向新目标，绝不重置卡顿。

---

## 三、交互热区、焦点与无障碍规范

- **触控热区**：移动端与核心操作按钮点击面积 ≥ \`44×44px\`；桌面端紧凑工具栏按钮 ≥ \`32×32px\`（可通过透明外扩热区保证视觉紧凑但易于点击）。
- **苹果蓝外焦点环**：仅在键盘导航时显示（\`:focus-visible\`），点击鼠标时不出现丑陋黑框：
  \`\`\`css
  .apple-focus:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.38);
  }
  \`\`\`
- **Reduced Motion 强制降级**：在全局样式中监听 \`@media (prefers-reduced-motion: reduce)\`，将所有位移动画收敛为瞬时或极短淡入淡出。

---

## 四、状态完备性（State Completeness）

每个真实界面组件必须显式设计全部 5 种状态，不得遗漏：
1. **Default（静息态）**：层次克制，不抢眼。
2. **Hover / Active（交互态）**：轻微底色浮起或下沉 \`scale(0.98)\`。
3. **Loading（加载态）**：几何尺寸与真实内容误差 ≤ 2px 的静谧骨架屏，禁止全屏刺眼菊花转圈。
4. **Empty（空态）**：用一句话说明此处将出现什么 + 1 个直接行动按钮。
5. **Error（错误态）**：内联就地提示原因与恢复动作，绝不使用浏览器原生 \`window.alert\`。
`
  },
  {
    id: 'ref-06',
    path: 'reference/06-anti-slop-detectors.md',
    folder: 'reference',
    title: '06-anti-slop-detectors.md',
    subtitle: '36 条确定性反 AI Slop 与 HIG 检测规则',
    role: '融合 Impeccable 确定性检测与 Apple 2026 HIG 的 P0–P2 硬审查规则库',
    language: 'markdown',
    content: `# 06. 确定性反 AI Slop 与 Apple HIG 检测规则（36 条）

借鉴 \`pbakaus/impeccable\` 的确定性检测思想，并吸收 Apple 2026 HIG（Liquid Glass、无障碍降级、宽容度交互与反模板工艺），本清单将主观审美拆解为 **36 条客观可验证的硬规则**。
执行 \`/cupertino audit\` 时，AI 必须逐条扫描代码，按 **P0（阻断）/ P1（严重）/ P2（打磨）** 列出具体 \`path:line\` 位置、实测数值与修复 Diff。

---

## A. 几何与布局（Geometry & Layout）
- **G01 [P0] 禁止卡片套卡片**：带边框/阴影的圆角容器内禁止再嵌套带边框圆角子卡片。改用 Grouped Inset List 或留白。
- **G02 [P1] 同心圆角校验**：检查嵌套容器 \`r_inner\` 是否近似 \`max(0, r_outer - padding)\`。禁止父子同为 \`rounded-2xl\`。
- **G03 [P1] 外边距 ≥ 内间距**：父容器 \`padding\` 不得小于内部子项 \`gap\`。
- **G04 [P0] 单行控件防折行**：顶栏导航、按钮、分段控件必须加 \`whitespace-nowrap shrink-0\`，禁止两行断裂。
- **G05 [P1] 触控热区达标**：移动端核心按钮与列表行高度 ≥ \`44px\`（桌面紧凑工具栏 ≥ \`28–32px\`，默认推荐 \`40px\`）。
- **G06 [P2] 按钮宽高比**：标准按钮水平内边距约为垂直内边距的 2 倍（如 \`px-4 py-2\`）。

## B. 色彩与材质（Color & Materials）
- **C01 [P0] 禁用 AI 紫蓝霓虹渐变**：禁止无缘由的紫-粉-蓝暗黑荧光渐变背景或发光外框。
- **C02 [P0] 对比度 WCAG AA**：正文（≤17pt）与背景对比度 ≥ \`4.5:1\`，大标题（≥18pt 或粗体）与交互控件 ≥ \`3:1\`。
- **C03 [P1] 禁止边框阴影双重叠加**：同一表面不得同时使用明显 \`border-2\` 与重 \`shadow-xl\`。
- **C04 [P1] 单一强调色克制**：全屏高饱和强调色不得超过 1 种主色（状态语义色除外），且面积 ≤ 10%。
- **C05 [P0] Dark Mode 完整配对**：禁止单态硬编码 \`bg-white\` 或 \`text-slate-900\` 导致暗色模式出现黑字黑底或白字白底。
- **C06 [P1] 禁止仅靠颜色表达状态**：红/绿/黄状态必须配合文字标签或语义图标。
- **C07 [P2] 毛玻璃必须提纯饱和度**：使用 \`backdrop-filter: blur(...)\` 时必须同时搭配 \`saturate(150%–180%)\` 与 1px 高光边。

## C. 排版与字阶（Typography）
- **T01 [P1] 大标题必须收紧字距**：≥ 24px 标题缺少负 \`letter-spacing\`（\`-0.02em\` 至 \`-0.03em\`）会显得松散廉价。
- **T02 [P1] 数字强制等宽对齐**：表格、KPI、时间、金额缺少 \`tabular-nums\` 视为不合规。
- **T03 [P2] 标题防孤字**：\`h1/h2\` 缺少 \`text-wrap: balance\` 或合理 \`max-w\` 限制。
- **T04 [P1] 禁止全大写微标签滥用**：避免 \`text-[10px] uppercase tracking-[0.2em]\` 式生硬标签堆叠。
- **T05 [P2] 字重 ≤ 2 档**：同屏正文/标题字重组合过多（同时出现 300/400/500/600/700/800）；小字号禁用 \`font-thin\` / \`font-light\`。
- **T06 [P1] 禁止幽灵水印大字**：禁止在内容或标题背后放置巨大半透明装饰水印文字。

## D. 反廉价装饰与 Chrome（Anti-Clutter）
- **A01 [P0] 静态元数据去胶囊化**：分类、日期、数量、标签禁止包裹在 \`rounded-full border px-2\` 胶囊里，改为纯文本 + \`·\`。
- **A02 [P0] 禁止卡片左侧粗彩条**：绝对禁止 \`border-l-4\` / \`border-l-2\` 彩色竖条（典型 Bootstrap/AI 模板痕迹）。
- **A03 [P0] 禁止装饰性呼吸绿点**：静态标题、品牌名、导航旁禁止 \`bg-emerald-500 rounded-full animate-pulse\`。
- **A04 [P1] 禁止代码注释风标题**：严禁 \`// 01 ARCHITECTURE\`、\`>_ EXPLORE\`、\`FEAT_01\` 等伪极客前缀。
- **A05 [P1] 禁止无功能装饰控件**：顶栏禁止放置点不动的小铃铛、假设置齿轮、假搜索框或假在线延迟条。
- **A06 [P1] 顶栏严格 3 区契约**：品牌字标（单元素无副标徽章）— 4~5 单行导航 — 1 主操作按钮。

## E. 动效与文案（Motion & Copy）
- **M01 [P1] 禁止动画布局属性**：严禁对 \`width/height/margin/top\` 做 transition。
- **M02 [P1] 无障碍动效降级**：样式表必须包含 \`prefers-reduced-motion: reduce\` 处理。
- **M03 [P2] 清除公关废话文案**：替换“赋能 / 无缝 / 颠覆性 / ✨”为直接、平实的动词与清晰说明；操作按钮名称与结果状态保持一致（“发布” → “已发布”）。

## F. 液态玻璃、交互宽容度与反模板化（Glass, Interaction & Craft）
- **I01 [P0] 严禁将 Liquid Glass / 毛玻璃放在内容层或玻璃套玻璃**：毛玻璃/液态玻璃只能用在浮于内容之上的功能层（顶栏、侧栏、底部栏、Sheet、Popover），严禁给普通内容卡片或列表行套毛玻璃，更不可玻璃叠玻璃。
- **I02 [P0] 必须响应降低透明度与增强对比度降级**：凡使用毛玻璃或低透明边框，必须配置 \`prefers-reduced-transparency: reduce\`（回退实色表面）与 \`prefers-contrast: more\`（强化边线与文字对比度）。
- **I03 [P1] 禁止按硬编码设备宽度写死布局**：避免 \`w-[390px]\`、\`UIScreen.main.bounds\` 或按设备型号硬分支；基于可用窗口/容器空间（流式断点、CSS Container Queries、Size Classes）自适应并保持全尺寸功能完整。
- **I04 [P1] 可撤销操作禁用确认弹窗（Undo 优于 Alert）**：归档、移除标签、静音等可恢复操作直接生效并提供即时 Undo Toast；仅对不可逆高危破坏操作弹确认框。
- **I05 [P1] 不可用命令应置灰而非突然隐藏**：保持感知稳定性（Perceived Stability），当前不可执行的操作应 \`disabled\` 降低透明度并提示原因，而不是直接从界面抹除导致布局跳动。
- **I06 [P1] 警惕新一代“伪高级 AI 模板”与伪序列编号**：无产品依据的米黄高对比衬线+陶土红、暗黑荧光绿、零圆角发丝线报纸分栏、以及给无先后关系的特性强加 \`01 / 02 / 03\` 编号，均属新型模板化缺陷。
- **I07 [P1] 生成式 AI 交互必须透明、可微调、可撤回**：AI 生成内容需清晰披露边界、支持用户随时停止/改写/回退，不可在未经用户确认的情况下静默执行不可逆外部操作。
- **I08 [P2] 表单录入需选择优于输入且支持动态校验**：优先提供分段/下拉/日期选择器减少打字，内联实时校验并指明修复方式，不把所有错误留到提交后弹 Alert。
`
  },
  {
    id: 'ref-07',
    path: 'reference/07-liquid-glass-and-layers.md',
    folder: 'reference',
    title: '07-liquid-glass-and-layers.md',
    subtitle: 'Liquid Glass 双层架构、变体与跨端落地',
    role: 'Apple 2025+ 液态玻璃材质的严格分层纪律、审查清单与工程实现指南',
    language: 'markdown',
    content: `# 07. Liquid Glass（液态玻璃）与双层架构规范

Liquid Glass 是 Apple 在 2025+ HIG 中确立的新一代动态半透明材质。绝大多数 AI 看到“毛玻璃 / 液态玻璃”就会把整个页面的卡片、列表和背景全糊上一层半透明模糊——这是最严重的层次灾难。

---

## 一、不可逾越的双层模型（The Two Layers）

Apple 将界面严格划分为且**仅划分为两层**：

\`\`\`text
┌──────────────────────────────────────────────────────────┐
│  Functional Layer（浮动功能层） ← 唯一允许使用 Liquid Glass  │
│  顶栏 · 底部标签栏 · 侧栏 · 悬浮工具条 · Popover · Sheet   │
├──────────────────────────────────────────────────────────┤
│  Content Layer（内容层）        ← 严禁使用 Liquid Glass    │
│  文本 · 列表 · 卡片 · 媒体画布 · 表单（使用实色或标准材质） │
└──────────────────────────────────────────────────────────┘
\`\`\`

- **内容层绝对禁止使用 Liquid Glass**：把玻璃铺在列表项、内容卡片或页面底图上会瞬间摧毁视觉层级，让文字难以扫读。唯一例外是内容层中处于**瞬时交互态**的微型控件（如按住拖动中的 Slider 滑块或 Toggle 拨片）。
- **让内容延伸到功能层下方**：顶栏、侧栏、底部栏下方不要垫一层实色背景条去隔断内容；让列表、图片或画布自然滚动穿透功能层底部，玻璃才有色彩与光线可折射。
- **禁止玻璃套玻璃（No Stacked Glass）**：不要在一个毛玻璃弹窗里再放一层毛玻璃卡片，这会彻底模糊空间前后关系。

---

## 二、Regular 与 Clear 两档变体选择

| 变体 Variant | 光学特性 | 适用场景 | Web 工程参考起始值 |
| :--- | :--- | :--- | :--- |
| **Regular（标准液态玻璃）** | 较强模糊 + 自动亮度平衡 + 滚动边缘柔化 | 绝大多数功能浮层：侧栏、顶栏、Popover、弹窗、任何含较多文字的浮层 | \`blur(24px–32px) saturate(160%)\` · 浅色白底 \`68%–80%\` / 深色暗底 \`66%–78%\` |
| **Clear（清透液态玻璃）** | 高度通透，最大程度保留底层画面细节 | **仅限**悬浮在高清照片、视频或视觉丰富的媒体画布之上的控制条 | \`blur(10px–16px) saturate(140%)\` · 背景 \`22%–38%\`（亮图需配 35% 暗遮罩） |

> **亮底媒体保护规则（35% Dimming Layer）**：当 \`Clear\` 变体浮在**明亮**的照片或视频上方时，必须叠加一层约 \`rgba(0, 0, 0, 0.35)\` 的柔和暗遮罩（Dimming Layer），否则白色图标与文字将无法通过可读性检验；暗调媒体则无需额外压暗。

---

## 三、玻璃上的色彩预算（Color on Glass）

1. **玻璃本身没有固有色**：它忠实映衬下方滚动内容的色调。玻璃上的图标与文字默认保持**单色（Monochrome）**——下方内容亮则文字深，下方内容暗则文字浅。
2. **主操作着色，其余克制**：整屏只允许 **1 个（至多 2 个）** 核心主操作使用着色强调（Prominent Tinted Glass，如“完成 / 保存”），且着色在**按钮背景**而非五颜六色的图标上；绝不允许一排工具栏按钮全部涂满彩色。
3. **品牌色让位给内容层**：不要把工具栏或标签栏染成刺眼的品牌大色块；让品牌色活在内容层与主视觉中，滚动经过玻璃下方时自然透出微光。
4. **静止首屏可读性校验**：不仅要看滚动时的效果，更要检查**初始静止滚动位置（Resting State）**下，玻璃上的文字与图标是否清晰锐利。

---

## 四、7 条 Liquid Glass 审查清单

每次使用或评审毛玻璃 / 液态玻璃界面，逐条打勾：
1. **分层纪律**：玻璃是否仅出现在浮动导航与控件层，内容卡片/列表是否保持干净不透明？
2. **数量克制**：自定义玻璃表面是否收敛在最关键的少数功能区？是否存在玻璃叠玻璃？
3. **变体匹配**：文字密集区域是否选用 \`Regular\`？\`Clear\` 是否只用在富媒体上方且亮图配了约 35% 暗遮罩？
4. **色彩预算**：单屏着色主按钮是否 ≤ 1~2 个？彩色内容上方的工具栏图标是否保持单色？
5. **滚动边缘融合（Scroll Edge Effect）**：内容滚动接近顶栏/底栏时是否有柔和渐隐过渡，而不是在栏下方硬涂一条死板实色横条？
6. **无障碍三态降级**：
   - \`prefers-reduced-transparency: reduce\` → 立即回退为**不透明实色表面 + 1px 清晰边框**
   - \`prefers-contrast: more\` → 加深填充不透明度与边界对比度
   - \`prefers-reduced-motion: reduce\` → 关闭形变与折射动画
7. **热区不被压缩**：玻璃胶囊或悬浮按钮的点击热区是否仍满足移动端 \`44×44pt\` / 桌面 \`28–32px\`？

---

## 五、跨技术栈工程实现对照

- **Web / React / Tailwind**：
  使用 \`backdrop-filter: saturate(160%) blur(24px)\`（附 \`-webkit-\` 前缀）+ 半透明背景 + \`1px\` 半透明内高光边；在全局 CSS 中用 \`@media (prefers-reduced-transparency: reduce)\` 强制覆盖为 \`backdrop-filter: none; background: var(--surface-elevated);\`。**性能提示**：\`backdrop-filter\` 叠加在高频动画上方开销昂贵，控制玻璃区域少而精。
- **SwiftUI / UIKit / AppKit**：
  优先使用系统标准导航栏/标签栏/Sheet（自动获得原生材质）；仅对自定义关键控件使用 SwiftUI \`glassEffect(_:in:)\`（\`Glass.regular\` / \`.clear\`）配合 \`GlassEffectContainer\` 编组，UIKit 使用 \`UIGlassEffect\`，AppKit 使用 \`NSGlassEffectView\`，并分支处理 \`accessibilityReduceTransparency\`。
- **Tauri / Electron**：
  **优先使用系统原生窗口材质而非 WebView 内 CSS 模拟**（Electron 的 macOS \`vibrancy\` / Windows \`backgroundMaterial\`；Tauri 的 \`window-vibrancy\` crate）。注意 WebKit WebView 在 macOS/Linux 上不支持 CSS \`prefers-reduced-transparency\`，需从原生层读取 \`NSWorkspace.accessibilityDisplayShouldReduceTransparency\` 注入页面。
- **Flutter / React Native**：
  Flutter 用 \`ClipRRect\` + \`BackdropFilter\` 叠半透明 \`DecoratedBox\`，监听 \`MediaQuery.highContrast\` 回退实色；React Native 用 \`expo-blur\` / \`BlurView\` 并读取 \`AccessibilityInfo.isReduceTransparencyEnabled()\`。Android 端不建议强行仿照 iOS 玻璃，改用轻透明或实色表面更稳定。
`
  },
  {
    id: 'ref-08',
    path: 'reference/08-craft-heritage-and-review.md',
    folder: 'reference',
    title: '08-craft-heritage-and-review.md',
    subtitle: '设计主见、五透镜评审法与专项交互模式',
    role: '用工作室审美主见打破新一代 AI 模板化，提供专业结构化设计评审框架',
    language: 'markdown',
    content: `# 08. 工作室主见、五透镜评审法与专项交互模式

只靠“去掉紫蓝霓虹、加上大圆角和浅灰背景”，很容易把产品改造成**毫无辨识度的白板模板**。
本手册解决两个高阶问题：**如何让界面既严守苹果秩序又有独特主见**，以及**如何执行资深设计总监级别的五透镜评审**。

---

## 一、工作室主见透镜（Craft & Point of View Lens）

在完成基础规整后，用以下 6 问拷问当前界面：

1. **它有设计主旨（Design Thesis）吗？**
   用一句话说清：这个页面唯一的职责是什么？用户关掉页面后，能记住哪一个最具产品气质的细节？（若是刻意低调的效率工具，明确说明“静谧克制本身就是正确选择”。）
2. **警惕新一代“伪高级 AI 模板三件套”**：
   除了老派紫蓝霓虹，如今 AI 生成界面泛滥着三种毫无产品依据的“高级感套路”：
   - ❌ 米黄暖纸底 + 高对比衬线大标题 + 陶土红点缀
   - ❌ 极暗近黑底 + 单一荧光酸绿 / 朱红高饱和点缀
   - ❌ 零圆角 + 满屏 1px 极细网格线 + 密集报纸分栏
   - ❌ 毫无先后顺序的内容强行贴上 \`01 / 02 / 03\` 编号，或空洞的“巨大数字 + 小标签 + 渐变装饰”Hero
   > **检验法则（反默认测试）**：如果把这套配色、字体和布局原封不动套给另一个完全不同品类的产品也毫无违和，那它就是**默认值（Default）**，而不是**设计选择（Choice）**。
3. **排版是否承载个性？**
   导航栏、表格与系统控件坚持清晰中性的系统字体栈；产品个性可以有节制地体现在 Display 主标题、编辑内容区或核心数字仪表上。
4. **结构元素是否在编码真实信息？**
   编号、眉标、分隔线和标签必须传达真实层级或顺序，绝不为“凑版式”而摆设。
5. **大胆只花在一处（One Signature Element）**：
   全页只留 **1 个** 令人过目不忘的视觉或交互记忆点（例如精密的交互实验台、源自业务对象的真实材质细节、或独特的数据可视化形态），周围的一切全部安静退后。
6. **删掉一个多余配饰（Remove One Accessory）**：
   审视全屏：还能拿掉哪一个边框、图标、副标题或徽章而不损失信息？若已无可删减，诚实说明界面已经足够精炼。

---

## 二、五透镜结构化审计法（5 Audit Lenses）

执行 \`/cupertino critique\` 或深度设计评审时，严格按以下 5 层顺序扫描（切勿颠倒）：

### Lens 1：无障碍与可读性（不达标即 P0 / Critical）
- 正文对比度 ≥ \`4.5:1\`，大字（≥18pt 或粗体）与控件 ≥ \`3:1\`（拿到色值必须算出准确比值）。
- 字体支持系统缩放且在超大字号下层级不崩塌；移动端正文 ≥ \`17pt\`（最小 \`11pt\`），桌面正文 ≥ \`13–15px\`（最小 \`10px\`）；小字禁用 Thin/Light。
- 触控热区：移动端默认 \`44×44pt\`（底线 \`28pt\`），桌面默认 \`28–32px\`（底线 \`20px\`），相邻控件留足防误触间距。
- 禁止仅靠颜色表达状态；纯图标按钮必配 \`aria-label\` / 读屏标签；桌面端支持全键盘 Tab 导航与可见焦点环。
- 响应 Reduced Motion、Reduced Transparency 与 Increased Contrast。

### Lens 2：平台与导航惯例（不达标通常为 P1 / High）
- **移动端**：顶级导航用 Tab Bar（仅用于切换视图，绝不放提交动作）；当前视图操作放 Toolbar；Sheet 一次仅弹一层、支持下滑关闭与明确出口；核心操作落在拇指易达区（中下部），严守 Safe Area。
- **桌面端**：主命令可从菜单栏/顶栏与标准快捷键触达；窗口流式缩放；侧栏层级 ≤ 2 层且可收起，底部不藏关键主操作；悬停与指针反馈清晰。
- **双端共用**：严守 Light / Dark 双态与 Liquid Glass 功能层边界。

### Lens 3：视觉秩序与工作室主见（P1 High / P2 Medium）
- 一色一义，绝不硬编码单态色值；严格执行同心圆角、发丝线与 Grouped Inset List。
- 渐进披露优于信息过载；布局跟随可用空间而非设备型号。
- 叠加上述「工作室主见 6 问」，检查是否陷入千篇一律模板。

### Lens 4：交互宽容度与状态反馈（通常为 P2 Medium）
- 加载瞬间立即给出骨架屏或确定性进度，不锁死用户操作。
- 反馈留在界面内（内联状态 / Toast），Alert 极度克制且绝不在启动时弹出。
- 可逆操作提供 **Undo**；不可逆破坏操作提供明确警告 + 取消按钮。
- 模态弹窗只做一件事，且出口一眼可见。

### Lens 5：内容与微文案一致性（通常为 P2 Medium）
- 按钮直接说出动作结果（“保存更改”而非“提交”），且全流程用词统一（“发布” → “已发布”）。
- 报错写清“出了什么问题 + 怎么解决”，不空洞道歉、不抛技术错误码。
- 空态说明此处用途并给出 1 个直接行动入口。

---

## 三、专业评审报告输出格式

执行 \`/cupertino critique\` 时使用以下清晰结构，只输出有实质内容的章节，绝不为凑数硬挤 20 条问题：

\`\`\`markdown
## 设计评审：<页面或组件名称>

### 总结（Summary）
2–3 句话给出整体评级：**Critical issues / Needs work / Good / Excellent**。
明确指出当前界面的 Design Thesis 与记忆点（或指出其缺失）。

### 阻断项（Critical / P0）
- **What**：具体问题（附实测数值或 \`path:line\`）
- **Why**：违背的原则或规则条款
- **Fix**：面向用户当前技术栈的可执行改动代码/数值

### 改进建议（Improvements · P1 / P2）
（同上格式，每条标注 High / Medium / Low）

### 工艺与主见笔记（Craft Notes）
点评设计主旨、排版气质、唯一记忆点与克制程度。

### 值得保留的亮点（What Works）
明确写清哪些布局、交互或细节已经做得很好，防止下轮迭代被误改破坏。
\`\`\`

---

## 四、四个高频专项场景补充规范

1. **生成式 AI 交互（Generative AI UX）**：
   - **明确披露**：清晰区分人工内容与 AI 生成结果，设定合理预期。
   - **人在回路（Human in the Loop）**：提供“停止生成、局部微调、一键回退/撤销”；在执行发送邮件、删除文件、扣费等不可逆动作前必须先征得确认。
   - **功能关闭兜底**：AI 不可用或用户关闭 AI 功能时，主流程依然完整优雅。
2. **首次引导与权限透明（Onboarding & Privacy）**：
   - 启动即直达核心体验，不弹广告、不强制先登录才能浏览；通过“边用边教”替代 5 页跳过式轮播。
   - 仅在用户触发相关功能的**当场语境（In Context）**中请求权限，并用人话说明为何需要该权限。
3. **表单与数据录入（Forms & Data Entry）**：
   - 能让用户选（分段控件、下拉、选择器）就不让用户打字；能由系统推断的默认值提前填好（绝不预填密码）。
   - 配合正确键盘类型、清晰的输入提示、自然 Tab 焦点顺序与动态内联校验。
4. **经典复古 / 致敬风设计（Retro & Heritage Mode）**：
   - 若用户明确要求“经典 Mac OS / Platinum / Aqua / 早期 iOS”风格：把时代感限定在**品牌视觉层**（配色、字形、图标气质与 1 个标志性元素），底层的导航惯例、响应式布局与现代无障碍底线（4.5:1 对比度、44pt 热区、缩放、暗色与键盘访问）**绝不降级**。
`
  },
  {
    id: 'ref-09',
    path: 'reference/09-cross-platform-mapping.md',
    folder: 'reference',
    title: '09-cross-platform-mapping.md',
    subtitle: '跨平台术语词表与多端工程映射',
    role: '把 Apple HIG 精准翻译至 Web / SwiftUI / Tauri / Electron / Flutter / RN',
    language: 'markdown',
    content: `# 09. 跨平台术语词表与多端工程映射

Cupertino Craft 的核心原则适用于所有端。面对不同技术栈的开发者时，**翻译为对方框架的原生词汇，但绝不稀释设计原则本身**。

---

## 一、核心概念跨端词表

| Apple HIG 概念 | Web (React / Tailwind) | SwiftUI / UIKit / AppKit | Tauri / Electron (桌面) | Flutter / React Native (移动) |
| :--- | :--- | :--- | :--- | :--- |
| **语义颜色（Semantic Colors）** | CSS Variables (\`--surface-*\`, \`--label-*\`) | \`Color(.label)\`, \`UIColor.secondarySystemBackground\` | CSS 变量 + 原生主题同步 | \`ThemeData.colorScheme\`, Design Tokens |
| **光学字体栈（SF Pro / New York）** | \`-apple-system, "SF Pro Display/Text", "PingFang SC"\` | \`.font(.headline)\`, Dynamic Type Text Styles | 系统 UI 字体栈 | 平台原生字体 / \`TextTheme\` |
| **动态字号缩放（Dynamic Type）** | \`rem\` 排版 + 响应浏览器缩放/系统字号 | 自动支持 \`@ScaledMetric\` / Dynamic Type | 缩放比例 + 字体设置 | \`MediaQuery.textScaler\`, \`allowFontScaling\` |
| **统一图标体系（SF Symbols）** | Lucide / Heroicons（统一 \`strokeWidth={1.75}\`） | \`Image(systemName:)\`（随字重自适应） | 统一线性图标库 | Material Symbols / Lucide / SF Symbols 桥接 |
| **底部标签栏（Tab Bar）** | 移动端固定底栏（≤5 项，仅导航） | \`TabView\`, \`UITabBarController\` | 桌面改用侧栏或顶栏 | \`NavigationBar\` / \`BottomNavigationBar\` / Tab Navigator |
| **分栏与侧栏（Split View / Sidebar）** | \`240–260px\` 侧栏 + \`flex-1 min-w-0\` 主区 | \`NavigationSplitView\`, \`UISplitViewController\` | 原生 Vibrancy 侧栏 + 主区 | \`NavigationRail\` + Detail / 自适应分栏 |
| **工具栏（Toolbar）** | 52–56px 吸顶 3 区栏 / 视图局部操作栏 | \`.toolbar\`, \`UIToolbar\`, \`NSToolbar\` | 统一标题工具栏 + 原生菜单栏 | \`AppBar\` / Header Toolbar |
| **弹窗与浮层（Sheet / Popover）** | Dialog / Drawer / Popover（带 \`Esc\` 关闭） | \`.sheet\`, \`.popover\`, \`UISheetPresentationController\` | Modal Panel / Popover | \`showModalBottomSheet\` / Modal Sheet |
| **液态玻璃（Liquid Glass / Vibrancy）** | \`backdrop-filter: saturate(160%) blur(24px)\` | \`glassEffect(_:in:)\`, \`UIGlassEffect\`, \`NSGlassEffectView\` | **优先原生** \`window-vibrancy\` / Electron \`vibrancy\` | \`BackdropFilter\` / \`expo-blur\` \`BlurView\` |
| **自适应尺寸类（Size Classes）** | CSS Media Queries + \`@container\` 容器查询 | \`horizontalSizeClass\`, \`traitCollection\` | 窗口流式布局 + 最小宽高约束 | \`LayoutBuilder\`, \`MediaQuery.sizeOf\`, \`useWindowDimensions\` |
| **安全区域（Safe Area）** | \`env(safe-area-inset-*)\` | 自动 Safe Area Insets | 标题栏/交通灯按钮留空区 | \`SafeArea\`, \`useSafeAreaInsets\` |
| **读屏无障碍（VoiceOver）** | 语义 HTML + ARIA (\`aria-label\`, \`role\`, \`aria-live\`) | \`.accessibilityLabel\`, \`.accessibilityHint\` | ARIA + 原生无障碍树 | \`Semantics\` / \`accessibilityLabel\` |

---

## 二、各平台必查惯例

### 1. Web 应用（React / Vue / Tailwind）
- **平台边界意识**：Web 应用遵循 Apple 的**基础原则与视觉/交互/排版/无障碍规范**，但不要生搬硬套伪造的 macOS 红黄绿红绿灯窗口按钮或假状态栏。
- **键盘与焦点**：所有可点击元素使用原生 \`<button>\` / \`<a>\`，提供清晰 \`:focus-visible\` 焦点环，弹窗支持 \`Esc\` 关闭与焦点锁定。
- **降级完备**：CSS 同时配置 \`prefers-color-scheme\`、\`prefers-reduced-motion\`、\`prefers-reduced-transparency\`、\`prefers-contrast: more\`。

### 2. 桌面跨端应用（Tauri / Electron）
- **像原生软件，不像套壳网页**：提供完整的原生菜单栏（覆盖工具栏所有高频命令）、标准系统快捷键（\`⌘,\` 打开设置、\`⌘W\` 关闭窗口、\`⌘Z\` 撤销）、右键上下文菜单与清晰指针悬停反馈。
- **优先原生材质与窗口外观**：macOS 优先使用 Electron \`vibrancy\` 或 Tauri \`window-vibrancy\`（自动响应系统降低透明度），仅在 WebView 内部局部浮层使用 CSS \`backdrop-filter\` 并桥接原生降透明度设置。
- **窗口弹性**：支持自由缩放与多窗口，核心信息绝不隐藏在容易被截断的极窄底栏中。

### 3. 移动跨端应用（Flutter / React Native）
- **布局跟随窗口而非机型**：用 \`LayoutBuilder\` / \`MediaQuery.sizeOf\` / \`useWindowDimensions\` 响应大屏、分屏与折叠屏（如 iPhone Duo 双屏与折痕安全区），绝不硬编码 \`390px\` 屏幕宽。
- **双平台一致性决策**：一套代码同时发 iOS 与 Android 时，需对标签栏、Sheet 弹窗、返回手势、毛玻璃（Android 宜采用实色或轻透明而非强仿玻璃）明确说明“遵循各自平台惯例”还是“统一品牌方案”。
- **触控与键盘**：保证 \`44pt\`（Android \`48dp\`）触控热区、完善键盘避让（Keyboard Avoidance）、响应系统字体缩放与 \`AccessibilityInfo\` 无障碍开关。
`
  },
  {
    id: 'cmd-playbooks',
    path: 'commands/playbooks.md',
    folder: 'commands',
    title: 'playbooks.md',
    subtitle: '14 条 /cupertino 指令执行剧本',
    role: '每个设计调校、液态玻璃、主见重构、五透镜评审与抛光指令的分步 SOP',
    language: 'markdown',
    content: `# /cupertino 指令执行剧本（Command Playbooks · 14 条）

本文件定义 14 条核心指令的标准操作流程。当用户触发任一指令时，严格按对应剧本分步执行，用实测数值说话，不跳步、不泛泛而谈。

---

## 1. \`/cupertino init\` — 初始化产品语境、主旨与模式
1. 识别产品的目标人群、目标技术栈（Web / SwiftUI / Tauri / Electron / Flutter / RN）、核心任务与情感基调。
2. 用一句话定义 **Design Thesis（设计主旨）** 与 **唯一 Signature Element（产品记忆点）**，防止后续做成千篇一律模板。
3. 从 4 种模式（\`Showcase\` / \`Utility\` / \`Reading\` / \`Ambient\`）中锁定主模式与唯一强调色，写入项目 \`PRODUCT.md\`。

## 2. \`/cupertino shape\` — 信息架构与自适应骨架定型
1. 在写样式前先定结构：确定采用 **Split View**（工具）、**Top Bar 3-Zone**（官网/文档）还是 **Tab Bar**（移动）。
2. 规划不同可用空间（Compact / Regular / Wide）下的流式排布，绝不按单一机型硬编码宽度。
3. 识别哪些区块用 Grouped Inset List、哪些用纯留白分割，彻底避免卡片套卡片。

## 3. \`/cupertino tokenize\` — 语义变量与无障碍底座抽取
1. 扫描现有硬编码色值（\`#fff\`, \`bg-slate-900\`, \`text-gray-500\`）。
2. 映射至 \`templates/tokens.css\` 中的语义变量（Canvas / Surface / Elevated / Label 4 级 / Separator / Accent）。
3. 同步写入 \`prefers-reduced-motion\`、\`prefers-reduced-transparency\` 与 \`prefers-contrast: more\` 三态降级，并验算 Light / Dark 对比度。

## 4. \`/cupertino clarify\` — Clarity 提纯降噪
1. 删除一切无实际功能的图标、假状态点、冗余装饰边框和胶囊徽章墙。
2. 将嵌套卡片拍平为单一层级，用 \`24px–40px\` 留白或 1px 缩进分隔线替代框线。
3. 将按钮与提示文案压缩 30%~50%，改用平实动词，确认操作名与结果状态首尾一致。

## 5. \`/cupertino typeset\` — 光学排版与动态缩放精修
1. 为所有 ≥24px 标题施加负字距（\`-0.02em\` ~ \`-0.03em\`）与 \`text-wrap: balance\`。
2. 检查正文行宽是否控制在 \`60–68ch\`，中文行高是否达到 \`1.6–1.65\`，并在超大系统字号下层级不崩溃。
3. 为全部数字、日期、统计指标添加 \`tabular-nums\`，剔除小字号 \`font-thin/light\` 与多余字重。

## 6. \`/cupertino depth\` — 几何、圆角与表面层级校准
1. 对全页所有嵌套容器执行 \`r_inner = max(0, r_outer - padding)\` 校验并修正。
2. 确保非浮层卡片只使用“极浅底色差”或“1px 发丝线”之一，移除厚重投影与粗边框叠加。
3. 核验暗黑模式下是否遵守 **Elevation = Lighter**（层级越高灰度越亮 + 1px 顶部微高光边）。

## 7. \`/cupertino glass\` — Liquid Glass 双层架构与材质校准
1. 读取 \`reference/07-liquid-glass-and-layers.md\`，彻底清理误用在内容卡片/列表上的毛玻璃，确保玻璃仅存在于浮动功能层且绝不“玻璃套玻璃”。
2. 为文字密集浮层匹配 \`Regular\` 变体，为富媒体上方控件匹配 \`Clear\` 变体（亮图配约 35% 暗遮罩），并检查静止首屏与滚动边缘（Scroll Edge Effect）的可读性。
3. 控制着色主操作 ≤ 1~2 个，补齐 \`prefers-reduced-transparency\` 实色降级；若为 Tauri/Electron/原生端，优先采用系统原生材质 API。

## 8. \`/cupertino spring\` — 物理弹簧动效接入
1. 将僵硬的 \`linear\` 或慢速 \`ease-in-out\` 替换为 Apple Snappy / Smooth 弹簧曲线。
2. 为按钮加入 \`active:scale-[0.98]\` 物理按压感，为分段控件加入可中断共享滑块过渡。
3. 确认仅动画 \`transform / opacity\`，且保留 \`prefers-reduced-motion\` 回退。

## 9. \`/cupertino colorize\` — 克制色彩与暗色补偿
1. 检查全页颜色分布是否贴合 60-30-10（移除刺眼的多彩装饰卡片、紫蓝霓虹或无依据模板配色）。
2. 收敛交互主色至唯一 Accent Tint，并核验暗黑模式下 Accent 明度是否上调（如 \`#0071E3\` → \`#0A84FF\`）。
3. 核验所有状态色均配有清晰文字或语义图标，禁止仅靠颜色传达状态。

## 10. \`/cupertino audit\` — 36 条确定性源码与 HIG 审计
1. 逐条对照 \`reference/06-anti-slop-detectors.md\` 扫描目标源码或界面。
2. 按严重级别输出诊断报告（每条附具体 \`path:line\` 与实测数值）：
   - **P0 阻断**：对比度失败、暗色失效、卡片套卡片、胶囊墙、玻璃放内容层、缺失降透明度/减动效降级、装饰呼吸点、左侧粗彩条
   - **P1 严重**：同心圆角失配、硬编码设备宽度、高频确认框代替 Undo、隐藏不可用命令、新一代 AI 模板套路、AI 越权交互、缺少 \`tabular-nums\`、导航折行
   - **P2 打磨**：字距微调、孤字平衡、表单动态校验、文案精炼
3. 直接给出适配用户技术栈的可落地 Diff 修复方案。

## 11. \`/cupertino critique\` — 五透镜资深设计评审
1. 读取 \`reference/08-craft-heritage-and-review.md\`，先确认产品语境、目标平台、Design Thesis 与当前材料的可验证边界。
2. 依次通过 **5 大审计透镜**（1. 无障碍阻断 → 2. 平台惯例 → 3. 视觉秩序与主见 → 4. 交互宽容度与反馈 → 5. 文案一致性）逐层评审。
3. 按标准格式输出：**Summary（含评级）→ Critical → Improvements → Craft Notes → What Works（必写亮点）**，绝不为凑数过度挑刺。

## 12. \`/cupertino craft\` — 工作室主见与反模板化重构
1. 提炼当前产品的真实材质语境与唯一核心任务，给出清晰的 **Design Thesis**。
2. 规划紧凑的 Token 与布局方案，明确 **1 个 Signature Element（唯一记忆点）**，其余区域克制退后。
3. 执行**反默认自检**：“把这套配色、字体与布局套到另一个品类的产品上是否一样成立？”若是，则立即改写并说明为何新方案只属于当前产品；严守导航、控件与无障碍底线。

## 13. \`/cupertino polish\` — 出厂前像素抛光
1. 检查图标与相邻文字的光学对齐与笔画粗细统一（Web 统一 \`strokeWidth={1.75}\`）。
2. 统一所有列表缩进分隔线与卡片内边距对齐基线，核查可删掉的最后一个多余配饰。
3. 检查滚动穿透、吸顶边缘渐变显现时机、指针悬停与按压手感。

## 14. \`/cupertino harden\` — 边界、宽容度与无障碍加固
1. 为动态数据视图补全 Empty、Loading（几何匹配骨架屏）、Error（内联说明原因与解法）状态，为可撤销操作接入 Undo。
2. 用超长中英文标题、超大系统字号、极窄视口（375px）与纯键盘 Tab 导航逐一压测，加入 \`truncate\`、\`min-w-0\` 与 \`focus-visible\` 焦点环。
3. 验证 Light / Dark / 降低透明度 / 增强对比度 / 减弱动态效果五种状态切换均无闪烁、无对比度塌陷。
`
  },
  {
    id: 'tpl-tokens',
    path: 'templates/tokens.css',
    folder: 'templates',
    title: 'tokens.css',
    subtitle: '开箱即用的 Apple 语义设计变量模板',
    role: '直接复制进 Tailwind v4 / 标准 CSS 项目的完整 Token 底座',
    language: 'css',
    content: `/* ==========================================================================
   Cupertino Craft — Apple-Grade Semantic Design Tokens (Tailwind v4 Ready)
   直接复制到项目的全局样式表 (src/index.css / app/globals.css)
   ========================================================================== */

@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  /* 跨平台与 Apple 原生兼具的光学字体栈 */
  --font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", "PingFang SC", "Hiragino Sans GB", sans-serif;
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "DM Sans", "PingFang SC", "Hiragino Sans GB", sans-serif;
  --font-mono: "SF Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
}

:root {
  /* 60% 主画布与 30% 结构表面 */
  --surface-canvas: #F5F5F7;
  --surface-primary: #FFFFFF;
  --surface-secondary: #FBFBFD;
  --surface-grouped: #ECECF0;
  --surface-elevated: #FFFFFF;

  /* 四级语义文字透明度 */
  --label-primary: #1D1D1F;
  --label-secondary: rgba(29, 29, 31, 0.66);
  --label-tertiary: rgba(29, 29, 31, 0.42);
  --label-quaternary: rgba(29, 29, 31, 0.22);

  /* 发丝分隔线 */
  --separator-hairline: rgba(0, 0, 0, 0.08);
  --separator-strong: rgba(0, 0, 0, 0.14);

  /* 10% 单一强调色与状态语义色 */
  --accent: #0071E3;
  --accent-hover: #0077ED;
  --accent-tint: rgba(0, 113, 227, 0.10);
  --semantic-green: #248A3D;
  --semantic-amber: #B25000;
  --semantic-red: #D70015;

  /* 四档 Vibrancy 毛玻璃材质 */
  --material-ultrathin: rgba(255, 255, 255, 0.46);
  --material-thin: rgba(255, 255, 255, 0.66);
  --material-regular: rgba(255, 255, 255, 0.78);
  --material-thick: rgba(255, 255, 255, 0.90);
  --material-border: rgba(255, 255, 255, 0.52);

  /* 克制物理阴影（仅用于浮层与激活滑块） */
  --shadow-control: 0 1px 2px rgba(0, 0, 0, 0.06), 0 0.5px 1px rgba(0, 0, 0, 0.04);
  --shadow-sheet: 0 16px 40px rgba(0, 0, 0, 0.10), 0 1px 3px rgba(0, 0, 0, 0.05);

  /* 同心圆角基准 */
  --radius-control: 8px;
  --radius-card: 16px;
  --radius-sheet: 24px;

  /* Apple 物理曲线回退 */
  --ease-apple-snappy: cubic-bezier(0.2, 0, 0, 1);
  --ease-apple-smooth: cubic-bezier(0.22, 1, 0.36, 1);
}

.dark {
  /* Dark Mode 原则：层级越高，灰度越亮 */
  --surface-canvas: #0B0B0D;
  --surface-primary: #161618;
  --surface-secondary: #1C1C1E;
  --surface-grouped: #262629;
  --surface-elevated: #2C2C2E;

  --label-primary: #F5F5F7;
  --label-secondary: rgba(245, 245, 247, 0.68);
  --label-tertiary: rgba(245, 245, 247, 0.42);
  --label-quaternary: rgba(245, 245, 247, 0.20);

  --separator-hairline: rgba(255, 255, 255, 0.10);
  --separator-strong: rgba(255, 255, 255, 0.18);

  --accent: #0A84FF;
  --accent-hover: #409CFF;
  --accent-tint: rgba(10, 132, 255, 0.18);
  --semantic-green: #30D158;
  --semantic-amber: #FF9F0A;
  --semantic-red: #FF453A;

  --material-ultrathin: rgba(28, 28, 30, 0.44);
  --material-thin: rgba(28, 28, 30, 0.62);
  --material-regular: rgba(28, 28, 30, 0.76);
  --material-thick: rgba(36, 36, 38, 0.88);
  --material-border: rgba(255, 255, 255, 0.12);

  --shadow-control: 0 1px 2px rgba(0, 0, 0, 0.35);
  --shadow-sheet: 0 20px 48px rgba(0, 0, 0, 0.55);
}

/* 光学排版与等宽数字基础设施 */
html {
  font-family: var(--font-sans);
  background-color: var(--surface-canvas);
  color: var(--label-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.dark body {
  /* 暗底浅字光学微补偿 */
  letter-spacing: 0.006em;
}

h1, h2, h3 {
  font-family: var(--font-display);
  text-wrap: balance;
}

.apple-numeric {
  font-variant-numeric: tabular-nums;
}

.apple-vibrancy-regular {
  background-color: var(--material-regular);
  backdrop-filter: saturate(180%) blur(24px);
  -webkit-backdrop-filter: saturate(180%) blur(24px);
  border: 1px solid var(--material-border);
}

/* Liquid Glass 功能浮层近似实现（严禁用于内容卡片或列表行） */
.apple-liquid-glass-regular {
  background-color: var(--material-regular);
  backdrop-filter: saturate(160%) blur(26px);
  -webkit-backdrop-filter: saturate(160%) blur(26px);
  border: 1px solid var(--material-border);
  box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.45), 0 8px 28px rgba(0, 0, 0, 0.08);
}

.dark .apple-liquid-glass-regular {
  box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.16), 0 12px 32px rgba(0, 0, 0, 0.42);
}

.apple-liquid-glass-clear {
  background-color: var(--material-ultrathin);
  backdrop-filter: saturate(145%) blur(12px);
  -webkit-backdrop-filter: saturate(145%) blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.36);
}

.apple-focus:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 38%, transparent);
}

/* 无障碍降级三件套：减弱动态、降低透明度、增强对比度 */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

@media (prefers-reduced-transparency: reduce) {
  .apple-vibrancy-regular,
  .apple-liquid-glass-regular,
  .apple-liquid-glass-clear {
    background-color: var(--surface-elevated);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    border-color: var(--separator-strong);
  }
}

@media (prefers-contrast: more) {
  :root {
    --label-secondary: rgba(29, 29, 31, 0.84);
    --separator-hairline: rgba(0, 0, 0, 0.24);
    --separator-strong: rgba(0, 0, 0, 0.38);
  }
  .dark {
    --label-secondary: rgba(245, 245, 247, 0.86);
    --separator-hairline: rgba(255, 255, 255, 0.28);
    --separator-strong: rgba(255, 255, 255, 0.42);
  }
}
`
  },
  {
    id: 'tpl-product',
    path: 'templates/PRODUCT.template.md',
    folder: 'templates',
    title: 'PRODUCT.template.md',
    subtitle: '/cupertino init 生成的产品语境模板',
    role: '在动手写 UI 前锁定设计主旨、唯一记忆点、目标端与界面模式',
    language: 'markdown',
    content: `# PRODUCT.md — 产品语境与设计决策记录

> 由 \`/cupertino init\` 生成，放在项目根目录，确保后续所有页面与组件保持统一苹果味与独特产品主见。

## 1. 产品定位与设计主旨
- **产品名称**：<填写产品名>
- **目标平台与技术栈**：<Web (React/Tailwind) / macOS (SwiftUI/Tauri/Electron) / iOS (Flutter/RN)>
- **核心任务（Design Thesis）**：<用一句话描述这个应用/页面的唯一职责>
- **唯一记忆点（Signature Element）**：<用户关掉页面后最难忘的那 1 处源自产品本身的设计表达，其余一切退居幕后>
- **目标人群与使用场景**：<桌面高频效率 / 移动碎片阅读 / 展示发布 / 沉浸媒体>

## 2. 界面模式（四选一，严禁混用）
- **主模式**：\`Utility\`（备选：\`Showcase\` / \`Reading\` / \`Ambient\`）
- **参考原型**：<如 macOS Notes / Apple.com / Apple Developer Docs / Apple Music>
- **导航骨架**：<240–260px Split View 侧栏 / 3 区顶栏 / 底部 Tab Bar>

## 3. 视觉与交互约束锚点
- **唯一系统强调色（Accent Tint）**：Light \`#0071E3\` · Dark \`#0A84FF\`（占比 ≤ 10%，单屏着色主操作 ≤ 1~2 个）
- **表面层级策略**：内容层采用 60% 中性画布 + 30% 语义表面 + 1px 发丝线（严禁卡片套卡片）；Liquid Glass / 毛玻璃仅用于浮动功能层
- **字体策略**：中英混排（中文行高 1.65，≥24px 标题负字距 \`-0.025em\`，所有数值 \`tabular-nums\`，支持系统字体缩放）
- **无障碍与宽容度**：响应 Reduced Motion / Reduced Transparency / Increased Contrast；可撤销操作优先提供 Undo 而非确认弹窗
- **禁止清单**：禁用紫蓝霓虹渐变、静态胶囊标签墙、左侧粗彩条、呼吸绿点、无依据 AI 模板三件套与公关废话文案
`
  },
  {
    id: 'tpl-design',
    path: 'templates/DESIGN.template.md',
    folder: 'templates',
    title: 'DESIGN.template.md',
    subtitle: '/cupertino tokenize 生成的设计系统清单',
    role: '记录当前项目的语义变量、圆角公式、动效档位与组件约定',
    language: 'markdown',
    content: `# DESIGN.md — 项目设计系统速查手册

> 由 \`/cupertino tokenize\` 生成，作为项目级单点真相（Single Source of Truth）。

## 1. 语义表面与对比度
| Token | Light | Dark | 使用位置 |
| :--- | :--- | :--- | :--- |
| \`--surface-canvas\` | \`#F5F5F7\` | \`#0B0B0D\` | 页面底层背景 |
| \`--surface-primary\` | \`#FFFFFF\` | \`#161618\` | 主卡片与 Grouped Inset List |
| \`--surface-elevated\` | \`#FFFFFF\` | \`#2C2C2E\` | Sheet / Popover / 激活滑块 |
| \`--separator-hairline\` | \`rgba(0,0,0,0.08)\` | \`rgba(255,255,255,0.10)\` | 列表缩进分隔线与顶栏底边 |

## 2. 同心圆角约定
- **Sheet / 大容器**：外圆角 \`24px\`，内边距 \`12px\` → 内元素 \`12px\`
- **标准卡片 / Grouped List**：\`16px\`
- **分段控制器槽**：外圆角 \`10px\`，内边距 \`2px\` → 滑块 \`8px\`

## 3. 弹簧动效约定
- **微交互 / 滑块**：Snappy（\`visualDuration: 0.28, bounce: 0\`）
- **面板展开 / 视图切换**：Smooth（\`visualDuration: 0.42, bounce: 0\`）
- **Reduced Motion**：开启时所有位移动画收敛至 \`0.01ms\`
`
  },
  {
    id: 'agents-md',
    path: 'AGENTS.md',
    folder: 'root',
    title: 'AGENTS.md',
    subtitle: 'Codex 与通用 Agent 操作入口',
    role: '让 OpenAI Codex 与多 Agent 框架自动遵循 Cupertino Craft 工作流',
    language: 'markdown',
    content: `# AGENTS.md — Cupertino Craft Agent 操作指引

当进行界面设计、前端重构、Liquid Glass 材质落地、无障碍体检或 UI/UX 代码审计时，严格遵循本目录的 Cupertino Craft 规范：

1. **先读宪法**：完整阅读 \`SKILL.md\`，遵循 1→5 冲突仲裁优先级、Apple 2026 八大原则、10 条量化红线与工作纪律。
2. **按需加载手册**（每次只加载 2–4 份最相关文件，不要盲目全量灌入）：
   - 架构与原则：\`reference/01-philosophy-and-modes.md\`、\`reference/02-spatial-and-geometry.md\`
   - 排版与微文案：\`reference/03-typography-and-copy.md\`
   - 色彩与暗黑模式：\`reference/04-color-materials-darkmode.md\`、\`templates/tokens.css\`
   - Liquid Glass 与双层架构：\`reference/07-liquid-glass-and-layers.md\`
   - 弹簧物理与交互：\`reference/05-motion-and-interaction.md\`
   - 源码审计与五透镜评审：\`reference/06-anti-slop-detectors.md\`、\`reference/08-craft-heritage-and-review.md\`
   - 跨平台映射（SwiftUI / Tauri / Electron / Flutter / RN）：\`reference/09-cross-platform-mapping.md\`
3. **响应 \`/cupertino\` 指令**：收到 \`/cupertino <verb>\` 时，按 \`commands/playbooks.md\` 中对应剧本分步执行。
4. **实测与克制**：用具体数值和 \`path:line\` 说话；区分规范引用与个人设计判断；好设计给简短评审并写出 What Works，不磨平产品个性。
`
  },
  {
    id: 'gemini-md',
    path: 'GEMINI.md',
    folder: 'root',
    title: 'GEMINI.md',
    subtitle: 'Antigravity / Gemini 自动触发入口',
    role: '放入工作区或 Antigravity Skill 目录后自动激活苹果级设计审查与生成',
    language: 'markdown',
    content: `# Cupertino Craft — Antigravity / Gemini 设计规则入口

当用户请求设计新界面、重构页面、消除 AI 廉价味/模板味、实现 Liquid Glass / Vibrancy 毛玻璃、执行无障碍审计，或输入 \`/cupertino\` 指令时：

1. 首先阅读 \`SKILL.md\`，锁定界面模式（Showcase / Utility / Reading / Ambient）与 1→5 冲突仲裁顺序。
2. 根据任务类型按需加载 \`reference/\` 下 2–4 份专项手册（涉及毛玻璃必读 \`07-liquid-glass-and-layers.md\`，涉及评审与反模板化必读 \`08-craft-heritage-and-review.md\`，非 Web 技术栈必读 \`09-cross-platform-mapping.md\`）。
3. 执行代码审计时，逐条对照 \`reference/06-anti-slop-detectors.md\`（36 条规则），标注 \`path:line\`、实测对比度/尺寸数值与可执行修复 Diff。
4. 执行设计评审时，使用五透镜框架并输出 Summary / Critical / Improvements / Craft Notes / What Works，诚实区分规范条款与工作室设计判断。
5. 输出代码前完成 \`SKILL.md\` 末尾的 8 项出厂前终检门禁（含同心圆角、去胶囊化、Liquid Glass 功能层边界及无障碍降级三件套）。
`
  },
  {
    id: 'cursorrules-file',
    path: '.cursorrules',
    folder: 'root',
    title: '.cursorrules',
    subtitle: 'Cursor IDE 开箱即用规则入口',
    role: '放在项目根目录即可让 Cursor 自动启用 Cupertino Craft 规范',
    language: 'markdown',
    content: `You are following the Cupertino Craft (v2.0) Apple-grade UI/UX design and code-review skill.

1. Read SKILL.md first before generating, refactoring, or auditing any UI code.
2. Follow the 1->5 Order of Resolution (Function -> Legibility & A11y -> Spatial & Concentric Math -> Deference & Hierarchy -> Materials, Craft & Spring) and Apple's 2026 eight design principles.
3. Load only the 2-4 most relevant guides under reference/:
   - Architecture & Modes: reference/01-philosophy-and-modes.md, reference/02-spatial-and-geometry.md
   - Typography & Copy: reference/03-typography-and-copy.md
   - Color & Dark Mode: reference/04-color-materials-darkmode.md, templates/tokens.css
   - Liquid Glass & Two-Layer Rule: reference/07-liquid-glass-and-layers.md
   - Spring Motion & Interaction: reference/05-motion-and-interaction.md
   - 36-Rule Code Audit & 5-Lens Review: reference/06-anti-slop-detectors.md, reference/08-craft-heritage-and-review.md
   - Cross-Platform Translation: reference/09-cross-platform-mapping.md
4. Execute any /cupertino <command> strictly via commands/playbooks.md.
5. Use exact numbers and path:line citations, translate vocabulary to the project's framework, keep Liquid Glass strictly on floating functional layers with reduced-transparency fallbacks, and never flatten a product's character into a generic template.
`
  },
  {
    id: 'readme-md',
    path: 'README.md',
    folder: 'root',
    title: 'README.md',
    subtitle: 'GitHub 仓库首页与多平台 AI 接入指南',
    role: '支持 npx skills add、Claude Code、Antigravity、Cursor、Codex 与通用大模型',
    language: 'markdown',
    content: `# Cupertino Craft v2.0

融合 **pbakaus/impeccable** 的模块化 Skill 路由架构、**Apple Human Interface Guidelines（2026 八大原则 × Liquid Glass 双层规范）** 与 **工作室主见评审法**，让任意未经专门视觉微调的 AI 模型都能稳定产出克制、精密、有产品辨识度的苹果级界面。

---

## 目录结构（20 份标准 Skill 文件）

\`\`\`text
cupertino-craft/
├── SKILL.md                             # 主入口宪法、2026 八大原则、10 条量化红线与指令路由
├── AGENTS.md                            # Codex / 通用 Agent 开箱即用入口
├── GEMINI.md                            # Antigravity / Gemini 开箱即用入口
├── .cursorrules                         # Cursor IDE 开箱即用入口
├── README.md                            # 安装与使用说明
├── LICENSE                              # MIT 开源协议
├── ALL-IN-ONE-PROMPT.md                 # 单文件合并版（直粘任意对话模型）
├── reference/
│   ├── 01-philosophy-and-modes.md       # 2026 八大原则 × 经典传承 × 4 种界面模式
│   ├── 02-spatial-and-geometry.md       # 同心圆角公式、4pt 网格与 Grouped Inset List
│   ├── 03-typography-and-copy.md        # 中英光学字距、Dynamic Type 与 Apple 微文案
│   ├── 04-color-materials-darkmode.md   # 60-30-10、Vibrancy 材质与暗色抬升
│   ├── 05-motion-and-interaction.md     # WWDC 弹簧物理预设与触控无障碍
│   ├── 06-anti-slop-detectors.md        # 36 条确定性反 AI 味与 HIG 源码审计规则
│   ├── 07-liquid-glass-and-layers.md    # Liquid Glass 双层架构、变体、色彩预算与跨端实现
│   ├── 08-craft-heritage-and-review.md  # 工作室主见、五透镜评审法与专项交互模式
│   └── 09-cross-platform-mapping.md     # Web / SwiftUI / Tauri / Electron / Flutter / RN 词表
├── commands/
│   └── playbooks.md                     # 14 条 /cupertino 设计调校、主见重构与审计剧本
└── templates/
    ├── tokens.css                       # Light/Dark 语义变量 + Liquid Glass + 无障碍三态降级
    ├── PRODUCT.template.md              # /cupertino init 产品语境、主旨与记忆点模板
    └── DESIGN.template.md               # /cupertino tokenize 设计系统模板
\`\`\`

---

## 快速安装与使用

### 1. 通过 Agent Skills CLI 安装（推荐）
\`\`\`bash
npx skills add Tera-Dark/cupertino-craft
\`\`\`

### 2. Claude Code / Antigravity / OpenAI Codex 手动安装
\`\`\`bash
# Claude Code 项目级 / 全局安装
mkdir -p .claude/skills && cp -r cupertino-craft .claude/skills/cupertino-craft

# Antigravity 项目级安装（内置 GEMINI.md 入口）
mkdir -p .agents/skills && cp -r cupertino-craft .agents/skills/cupertino-craft
\`\`\`

### 3. Cursor / Windsurf
直接将包内的 \`.cursorrules\` 复制到项目根目录，或将 \`SKILL.md\` 放入 \`.cursor/rules/cupertino-craft.mdc\`，按需 \`@reference/\` 加载对应专项手册。

### 4. 任意通用大模型（ChatGPT / Gemini / DeepSeek / Qwen 网页版）
直接复制 \`ALL-IN-ONE-PROMPT.md\` 粘贴为 System Prompt 或首条对话消息，即可在对话中使用：
- \`/cupertino init 规划一个 macOS 风格的个人财务看板\`
- \`/cupertino glass 校准顶栏与侧栏的 Liquid Glass 分层与降透明度回退\`
- \`/cupertino craft 消除当前页面的白板模板味，确立唯一产品记忆点\`
- \`/cupertino critique 用五透镜法评审当前界面并输出 What/Why/Fix 报告\`
- \`/cupertino audit 对当前源码执行 36 条反 AI 味与 HIG 审计\`

---

## 致谢与设计灵感
- Skill 模块化路由、原子指令与反 AI Slop 确定性检测思想受 [pbakaus/impeccable](https://github.com/pbakaus/impeccable) 启发
- Apple 2026 八大原则、Liquid Glass 双层架构、五透镜评审法、工作室主见透镜与跨平台词表受 [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) 启发
- 视觉与交互原则遵循 Apple Human Interface Guidelines
`
  },
  {
    id: 'license-file',
    path: 'LICENSE',
    folder: 'root',
    title: 'LICENSE',
    subtitle: 'MIT 开源许可协议',
    role: '上传 GitHub 开源仓库的标准许可文件',
    language: 'markdown',
    content: `MIT License

Copyright (c) 2026 Cupertino Craft Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`
  }
];

/**
 * Generates a single self-contained prompt bundle so any untrained LLM
 * without filesystem access (e.g. web chat UIs) can read the entire Skill in one paste.
 */
export function buildCombinedSkillMarkdown(): string {
  const orderedIds = [
    'skill-md',
    'ref-01',
    'ref-02',
    'ref-03',
    'ref-04',
    'ref-05',
    'ref-06',
    'ref-07',
    'ref-08',
    'ref-09',
    'cmd-playbooks',
    'tpl-tokens',
  ];

  const header = `# Cupertino Craft v2.0 — Complete Self-Contained Design Skill (Single-File Edition)
> 本文件为完整合并版，可直接粘贴到任何 AI 模型的 System Prompt 或首条对话中。
> 请在生成、重构或评审任何 UI 代码前完整遵循以下设计宪法、Apple 2026 八大原则、Liquid Glass 双层规范与 36 条反 AI 味检测规则。

---
`;

  const body = orderedIds
    .map((id) => {
      const file = SKILL_FILES.find((f) => f.id === id);
      if (!file) return '';
      if (file.language === 'css') {
        return `\n\n## [FILE: ${file.path}]\n\`\`\`css\n${file.content.trim()}\n\`\`\``;
      }
      return `\n\n## [FILE: ${file.path}]\n\n${file.content.trim()}`;
    })
    .join('\n\n---');

  return header + body;
}
