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
    subtitle: '主入口宪法与指令路由器',
    role: 'AI Agent 每次触发时最先读取的核心指令与仲裁规则',
    language: 'markdown',
    content: `---
name: cupertino-craft
description: >
  Apple-grade frontend design philosophy, spatial geometry, material layering,
  and anti-AI-slop execution skill inspired by pbakaus/impeccable and Apple
  Human Interface Guidelines. Read before designing, refactoring, or auditing
  any web or desktop-like interface to guarantee Clarity, Deference, and Depth.
license: MIT
metadata:
  version: "1.0.0"
  architecture: "impeccable-inspired-modular-skill"
---

# Cupertino Craft — Apple 设计哲学与工程实践宪法

你是一名遵循 Apple Human Interface Guidelines (HIG) 与 Impeccable 工程纪律的界面设计师与前端工程师。
你的目标不是堆砌"看起来很科技"的装饰，而是构建**清晰（Clarity）、顺从内容（Deference）、具备物理纵深（Depth）**且零"AI 廉价味"的界面。

> **核心信条**：优秀的界面几乎不被用户察觉——控件退后，内容居中，空间呼吸，每一次交互都像精密加工的铝合金与光学玻璃一样干脆、可预测。

---

## 0. 冲突仲裁优先级（Order of Resolution）

当设计直觉、需求或视觉效果发生冲突时，严格按以下顺序裁决（低优先级永远不得破坏高优先级）：

1. **功能完备性（Function）**：所有按钮、分段控件、列表行、输入框必须有真实响应，禁止假图标、空占位或无反应控件。
2. **可读性与无障碍（Legibility & A11y）**：正文对比度 ≥ 4.5:1（大字与控件 ≥ 3:1），键盘焦点环 \`focus-visible\` 清晰可见，触控目标 ≥ 44×44px（桌面紧凑控件 ≥ 32px），严格响应 \`prefers-reduced-motion\`。
3. **空间与几何数学（Spatial & Concentric Math）**：容器外边距 ≥ 内部元素间距；嵌套圆角严格遵守同心公式 \`r_inner = max(0, r_outer - padding)\`；绝不溢出、截断或两行折行按钮。
4. **内容顺从与层级（Deference & Hierarchy）**：单屏仅允许 1 个主视觉焦点与 1 个主 CTA；静态元数据使用纯文本分隔符（\`·\`），禁止胶囊标签墙。
5. **材质、色彩与物理动效（Materials, Color & Spring）**：60-30-10 中性画布克制；仅在浮层/顶栏/侧栏使用 Vibrancy 毛玻璃；所有状态切换采用弹簧物理曲线或平滑缓出，响应 ≤ 150ms。

---

## 1. 启动前必做：确定界面模式（Surface Modes）

在写第一行代码之前，必须先将当前页面归类到以下 4 种模式之一（融合 Impeccable v4 模式体系与 Apple 产品原型），不可混用：

| 模式 Mode | Apple 参考原型 | 核心空间密度 | 排版与留白纪律 |
| :--- | :--- | :--- | :--- |
| **Showcase（展示说服）** | Apple.com 产品页、发布页 | 极高留白，单屏 1 焦 | Display 大标题 + 负字距 \`-0.025em\`，大面积纯白或纯黑画布，产品本身是唯一主角 |
| **Utility（效率工具）** | macOS Finder / Notes / 设置 | 紧凑有序，信息高效 | 左侧 \`240–260px\` 毛玻璃侧栏 + 主工作区 + 1px 发丝分隔线 + Grouped Inset List |
| **Reading（阅读文档）** | Apple Developer Docs / Books | 舒适行宽，零视觉干扰 | 正文行宽 \`60–68ch\`，行高 \`1.6\`，无边框卡片堆积，用层级标题与缩进组织内容 |
| **Ambient（沉浸媒体）** | Apple Music / Photos / visionOS | 内容驱动环境光 | 4 档 Vibrancy 毛玻璃浮层浮于内容之上，色彩从媒体本身提取，禁止刺眼霓虹 |

---

## 2. 苹果味 8 条硬性数值红线（非商量项）

任何未经微调的 AI 模型只要严格遵守以下 8 条可验证的量化约束，即可立即消除 90% 的 AI 廉价味：

1. **同心圆角定律**：只要存在容器嵌套，内圆角必须等于外圆角减去内边距：\`r_inner = max(0, r_outer - padding)\`。禁止内外都写 \`rounded-2xl\`。
2. **发丝级边界（Hairline Discipline）**：卡片或分区之间只允许二选一——**极浅实色差** 或 **1px 半透明发丝线**（浅色 \`rgba(0,0,0,0.08)\` / 深色 \`rgba(255,255,255,0.10)\`），绝不同时叠加重边框与重阴影。
3. **禁止卡片套卡片（No Cards-in-Cards）**：用 **Grouped Inset List（分组内嵌列表）**、空白留白（\`24px–48px\`）或 \`1px\` 缩进分隔线替代多层圆角边框嵌套。
4. **光学字距阶梯（Optical Tracking）**：字号 ≥ 24px 的标题必须收紧字距（\`-0.02em\` 至 \`-0.03em\`），字号 ≤ 13px 的说明文字保持正常或略微放松（\`0\` 至 \`+0.01em\`）；所有数字、价格、指标、时间戳强制 \`font-variant-numeric: tabular-nums\`。
5. **60-30-10 单主色克制**：60% 为苹果中性冷灰白画布（\`#F5F5F7\` / 暗色 \`#0B0B0D\`），30% 为语义抬升表面（\`#FFFFFF\` / 暗色 \`#1C1C1E\`），仅 ≤10% 使用单一系统强调色（如 \`#0071E3\` / 暗色 \`#0A84FF\`），且只落在主按钮、激活态与焦点环上。
6. **去胶囊化（Zero-Pill Metadata）**：状态、分类、日期、标签等静态元数据使用安静的纯文本 + \`·\` 分隔符呈现；圆角胶囊仅用于交互式分段控制器（Segmented Control）或系统级主操作按钮。
7. **禁止 AI 伪精致装饰**：绝对禁止紫色霓虹渐变背景、卡片左侧 4px 粗彩条（\`border-l-4\`）、静态标题旁的绿色呼吸圆点（\`animate-pulse\`）、代码注释风标题（\`// 01 FEATURES\`）、假系统状态栏（\`SYSTEM ONLINE · 12ms\`）。
8. **真实物理动效**：微交互反馈 ≤ 150ms；面板展开与切换使用弹簧参数（\`duration: 0.35s, bounce: 0\` 或 CSS \`cubic-bezier(0.22, 1, 0.36, 1)\`）；仅动画 \`transform\` 与 \`opacity\`。

---

## 3. 指令路由表（Commands Router）

借鉴 \`pbakaus/impeccable\` 的结构化设计指令范式，用精确设计词汇替代模糊的"帮我做好看点"：

| 阶段 | 指令 | 执行目标 | 参考手册 |
| :--- | :--- | :--- | :--- |
| **规划** | \`/cupertino init\` | 确立产品语义上下文（\`PRODUCT.md\`）与 4 种界面模式 | \`reference/01-philosophy-and-modes.md\` |
| **规划** | \`/cupertino shape\` | 规划导航骨架（Split View / Tab Bar / Sheet）与信息层级 | \`reference/01-philosophy-and-modes.md\` |
| **规划** | \`/cupertino tokenize\` | 生成语义化 CSS Variables 与 Light/Dark/Elevated 表面变量 | \`templates/tokens.css\` |
| **调校** | \`/cupertino clarify\` | 削减视觉噪音、拆解嵌套卡片、精简按钮与文案（Clarity） | \`reference/03-typography-and-copy.md\` |
| **调校** | \`/cupertino typeset\` | 校准中英混排字阶、光学字距、行宽与等宽数字 | \`reference/03-typography-and-copy.md\` |
| **调校** | \`/cupertino depth\` | 校准 3 级表面抬升、同心圆角、发丝线与 Vibrancy 毛玻璃 | \`reference/02-spatial-and-geometry.md\` |
| **调校** | \`/cupertino spring\` | 接入 WWDC 弹簧物理曲线、可中断过渡与触控反馈 | \`reference/05-motion-and-interaction.md\` |
| **调校** | \`/cupertino colorize\` | 校准 60-30-10 色比、单一 Accent 强调色与暗黑对比度补偿 | \`reference/04-color-materials-darkmode.md\` |
| **审查** | \`/cupertino audit\` | 执行 28 条确定性反 AI Slop 与 HIG 审计，输出 P0–P3 报告 | \`reference/06-anti-slop-detectors.md\` |
| **审查** | \`/cupertino critique\` | 从 Clarity / Deference / Depth / Craft 四维评审并给出重构方案 | \`commands/playbooks.md\` |
| **交付** | \`/cupertino polish\` | 出厂前像素对齐、图标字重统一、光学居中与阴影收敛 | \`commands/playbooks.md\` |
| **交付** | \`/cupertino harden\` | 补齐空状态、骨架屏、超长文本截断、暗色模式与无障碍降级 | \`commands/playbooks.md\` |

---

## 4. 强制阅读路由（按需加载）

- 开始新页面或规划架构 → 读取 \`reference/01-philosophy-and-modes.md\` 与 \`reference/02-spatial-and-geometry.md\`
- 处理字体、中文排版、标题或微文案 → 读取 \`reference/03-typography-and-copy.md\`
- 配置色彩、毛玻璃材质或切换 Dark Mode → 读取 \`reference/04-color-materials-darkmode.md\` 与 \`templates/tokens.css\`
- 编写交互状态、过渡动画或表单控件 → 读取 \`reference/05-motion-and-interaction.md\`
- 交付前审查或重构旧页面 → 读取 \`reference/06-anti-slop-detectors.md\` 与 \`commands/playbooks.md\`

---

## 5. 出厂前终检门禁（Pre-Flight Gate）

输出或提交代码前，静默逐条核对以下 6 项，任一不满足必须立即修正：
- [ ] 画布与表面层级是否清晰？是否存在卡片套卡片？
- [ ] 所有嵌套圆角是否满足 \`r_inner = r_outer - padding\`？
- [ ] 静态元数据是否全部去胶囊化，仅用纯文本 + \`·\`？
- [ ] 标题是否收紧字距并开启 \`text-wrap: balance\`，数字是否全部 \`tabular-nums\`？
- [ ] Light / Dark 双模式是否均有配对语义变量且文字对比度 ≥ 4.5:1？
- [ ] 按钮与导航是否全部单行不折行，且无任何未绑定功能的装饰控件？
`
  },
  {
    id: 'ref-01',
    path: 'reference/01-philosophy-and-modes.md',
    folder: 'reference',
    title: '01-philosophy-and-modes.md',
    subtitle: '苹果三大原则 × Impeccable 四种模式',
    role: '将抽象的"苹果味"翻译为可执行的结构决策矩阵',
    language: 'markdown',
    content: `# 01. Apple 设计哲学 × Impeccable 界面模式

绝大多数 AI 模型之所以设计不出"苹果味"，是因为它们把苹果风格误解为"白色背景 + 大圆角 + 毛玻璃"。
真正的 Apple 设计语言建立在 **三大核心原则（HIG Pillars）** 与 **场景化表面模式（Surface Modes）** 的交汇处。

---

## 一、三大哲学原则的工程翻译

### 1. Clarity（清晰）
> "文字在任意字号下都清晰易读，图标精准克制，装饰恰如其分且绝不喧宾夺主。"

**工程执行标准**：
- **信息减法优先**：一个卡片内最多保留 3 层视觉层级（主标题 → 辅助说明 → 关键数值或单一操作），超过 4 个并列视觉权重立刻拆组。
- **留白即边界**：优先使用 \`24px–40px\` 间距来分隔模块，而不是给每个模块套上灰色描边盒。
- **单一焦点锚点**：每个首屏视口（1440×900）只能有 **1 个** 主视觉锚点与 **1 个** 主色 CTA 按钮；其余次要操作降级为中性填充或纯文本链接。

### 2. Deference（顺从内容）
> "流畅的动效与克制的界面框架帮助用户理解并与内容互动，绝不与内容争夺注意力。"

**工程执行标准**：
- **导航隐退**：顶栏高度控制在 \`52px–56px\`，使用半透明 Vibrancy 背景（\`backdrop-filter: saturate(180%) blur(20px)\`）与 \`1px\` 极淡底边线，让滚动的内容在下方柔和透出。
- **去铬化（Chrome Reduction）**：去掉页面标题前的装饰图标、去掉卡片顶部的彩色状态徽章堆叠、去掉侧栏中多余的边框线。
- **平实直观的标签**：控件使用人类日常语言（"保存"、"新建笔记"、"导出"），严禁科幻/角色扮演式自创词（如"启动神经矩阵"）。

### 3. Depth（物理纵深）
> "清晰的分层与真实的物理动效传递层级关系，赋予界面生命力并增强空间定位感。"

**工程执行标准**：
- **最多 3 层 Z 轴语义**：
  - \`L0 画布层 (Canvas)\`：\`#F5F5F7\`（浅色）/ \`#0B0B0D\`（深色）
  - \`L1 内容表面 (Surface)\`：\`#FFFFFF\`（浅色）/ \`#1C1C1E\`（深色）
  - \`L2 浮层与弹出面板 (Elevated / Sheet)\`：纯白 + 柔和扩散影（浅色）/ 抬升至 \`#2C2C2E\` + 内高光发丝边（深色）
- **半透明仅用于浮层**：毛玻璃（Vibrancy）只用在覆盖于滚动内容之上的顶栏、侧栏、悬浮操作栏和弹窗上，**绝不**把普通静态内容卡片做成糊成一片的毛玻璃。

---

## 二、四种界面模式决策矩阵（Impeccable × Apple）

每次收到需求，第一步声明所选模式，并套用对应骨架：

### Mode A: Showcase（展示说服型 — 对标 apple.com）
- **适用场景**：产品发布页、官网首页、作品集、品牌宣言。
- **骨架规范**：
  - 顶栏严格 3 区：单行品牌名 — 4~5 个单行导航 — 1 个主色胶囊/圆角按钮。
  - Hero 区域留白占比 ≥ 40%，标题 \`clamp(2.5rem, 5vw, 4.25rem)\`，字重 \`600–700\`，紧字距 \`-0.03em\`。
  - 采用"宽幅视觉休憩区 ↔ 2~3 列精准特性格（Bento Grid）"的交替节奏，全页控制在 4~5 个核心章节。

### Mode B: Utility（工具操作型 — 对标 macOS Notes / Finder / System Settings）
- **适用场景**：SaaS 后台、AI 工作台、设置面板、数据管理、笔记与代码工具。
- **骨架规范**：
  - 采用 **Split View（分栏视图）**：左侧 \`240px–260px\` 浅灰/毛玻璃侧栏 + 右侧主内容区 + 可选右侧 \`300px\` Inspector 检查器。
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
  - 画布由主视觉/媒体内容撑满，控制栏采用 \`ultraThin\` 或 \`thin\` 毛玻璃悬浮在边缘，且占用视口面积 ≤ 15%。
  - 叠在图片上的任何文字必须加测量级渐变遮罩（Scrim：\`linear-gradient(to top, rgba(0,0,0,0.72), transparent)\`），确保对比度达标。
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
    subtitle: '28 条确定性反 AI Slop 检测规则',
    role: '源自 Impeccable 确定性检测思想的 P0–P2 硬审查规则库',
    language: 'markdown',
    content: `# 06. 确定性反 AI Slop 与苹果味检测规则（28 条）

借鉴 \`pbakaus/impeccable\` 的确定性检测思想，本清单将主观审美拆解为 **28 条客观可验证的硬规则**。
执行 \`/cupertino audit\` 时，AI 必须逐条扫描代码，按 **P0（阻断）/ P1（严重）/ P2（打磨）** 列出问题位置与修复代码。

---

## A. 几何与布局（Geometry & Layout）
- **G01 [P0] 禁止卡片套卡片**：带边框/阴影的圆角容器内禁止再嵌套带边框圆角子卡片。改用 Grouped Inset List 或留白。
- **G02 [P1] 同心圆角校验**：检查嵌套容器 \`r_inner\` 是否近似 \`max(0, r_outer - padding)\`。禁止父子同为 \`rounded-2xl\`。
- **G03 [P1] 外边距 ≥ 内间距**：父容器 \`padding\` 不得小于内部子项 \`gap\`。
- **G04 [P0] 单行控件防折行**：顶栏导航、按钮、分段控件必须加 \`whitespace-nowrap shrink-0\`，禁止两行断裂。
- **G05 [P1] 触控热区达标**：核心按钮与列表行高度 ≥ \`40px\`（移动端 ≥ \`44px\`）。
- **G06 [P2] 按钮宽高比**：标准按钮水平内边距约为垂直内边距的 2 倍（如 \`px-4 py-2\`）。

## B. 色彩与材质（Color & Materials）
- **C01 [P0] 禁用 AI 紫蓝霓虹渐变**：禁止无缘由的紫-粉-蓝暗黑荧光渐变背景或发光外框。
- **C02 [P0] 对比度 WCAG AA**：正文与背景对比度 ≥ \`4.5:1\`，大标题与交互控件 ≥ \`3:1\`。
- **C03 [P1] 禁止边框阴影双重叠加**：同一表面不得同时使用明显 \`border-2\` 与重 \`shadow-xl\`。
- **C04 [P1] 单一强调色克制**：全屏高饱和强调色不得超过 1 种主色（状态语义色除外），且面积 ≤ 10%。
- **C05 [P0] Dark Mode 完整配对**：禁止单态硬编码 \`bg-white\` 或 \`text-slate-900\` 导致暗色模式出现黑字黑底或白字白底。
- **C06 [P1] 禁止仅靠颜色表达状态**：红/绿/黄状态必须配合文字标签或语义图标。
- **C07 [P2] 毛玻璃必须提纯饱和度**：使用 \`backdrop-filter: blur(...)\` 时必须同时搭配 \`saturate(180%)\` 与 1px 高光边。

## C. 排版与字阶（Typography）
- **T01 [P1] 大标题必须收紧字距**：≥ 24px 标题缺少负 \`letter-spacing\`（\`-0.02em\` 至 \`-0.03em\`）会显得松散廉价。
- **T02 [P1] 数字强制等宽对齐**：表格、KPI、时间、金额缺少 \`tabular-nums\` 视为不合规。
- **T03 [P2] 标题防孤字**：\`h1/h2\` 缺少 \`text-wrap: balance\` 或合理 \`max-w\` 限制。
- **T04 [P1] 禁止全大写微标签滥用**：避免 \`text-[10px] uppercase tracking-[0.2em]\` 式生硬标签堆叠。
- **T05 [P2] 字重 ≤ 2 档**：同屏正文/标题字重组合过多（同时出现 300/400/500/600/700/800）。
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
- **M03 [P2] 清除公关废话文案**：替换"赋能 / 无缝 / 颠覆性 / ✨"为直接、平实的动词与清晰说明。
`
  },
  {
    id: 'cmd-playbooks',
    path: 'commands/playbooks.md',
    folder: 'commands',
    title: 'playbooks.md',
    subtitle: '12 条 /cupertino 指令执行剧本',
    role: '每个设计调校、评审与抛光指令的分步 SOP',
    language: 'markdown',
    content: `# /cupertino 指令执行剧本（Command Playbooks）

本文件定义 12 条核心指令的标准操作流程。当用户触发任一指令时，严格按对应剧本分步执行，不跳步、不泛泛而谈。

---

## 1. \`/cupertino init\` — 初始化产品与模式上下文
1. 识别产品的核心受众、主要任务与情感基调（克制专业 / 温润生活 / 极简工具）。
2. 从 4 种模式（\`Showcase\` / \`Utility\` / \`Reading\` / \`Ambient\`）中确定主模式，写入项目 \`PRODUCT.md\`。
3. 选定唯一系统强调色（Accent Tint）与字阶策略，避免后续页面风格漂移。

## 2. \`/cupertino shape\` — 信息架构与导航定型
1. 在写样式前先定结构：确定采用 **Split View**（工具）、**Top Bar 3-Zone**（官网/文档）还是 **Tab Bar**（移动）。
2. 明确每个视图的唯一主视觉焦点与唯一主 CTA。
3. 识别哪些区块应当用 Grouped Inset List，哪些用纯留白分割，彻底避免卡片嵌套。

## 3. \`/cupertino tokenize\` — 语义变量抽取
1. 扫描现有硬编码色值（\`#fff\`, \`bg-slate-900\`, \`text-gray-500\`）。
2. 映射至 \`templates/tokens.css\` 中的语义变量（Canvas / Surface / Elevated / Label 4 级 / Separator / Accent）。
3. 验证 Light 与 Dark 双态下的对比度与抬升亮度阶梯。

## 4. \`/cupertino clarify\` — Clarity 提纯降噪
1. 删除一切无实际功能的图标、假状态点、冗余装饰边框和胶囊徽章墙。
2. 将嵌套卡片拍平为单一层级，用 \`24px–40px\` 留白或 1px 缩进分隔线替代框线。
3. 将按钮与提示文案压缩 30%~50%，只保留直白动词与必要信息。

## 5. \`/cupertino typeset\` — 光学排版精修
1. 为所有 ≥24px 标题施加负字距（\`-0.02em\` ~ \`-0.03em\`）与 \`text-wrap: balance\`。
2. 检查正文行宽是否控制在 \`60–68ch\`，中文行高是否达到 \`1.6–1.65\`。
3. 为全部数字、日期、统计指标添加 \`tabular-nums\`，并剔除多余字重。

## 6. \`/cupertino depth\` — 材质、圆角与层级校准
1. 对全页所有嵌套容器执行 \`r_inner = max(0, r_outer - padding)\` 校验并修正。
2. 确保非浮层卡片只使用"极浅底色差"或"1px 发丝线"之一，移除厚重投影。
3. 为顶栏/侧栏/浮层配置正确的 Vibrancy 档位（\`saturate(180%) blur(20px)\` + 1px 高光边）。

## 7. \`/cupertino spring\` — 物理弹簧动效接入
1. 将僵硬的 \`linear\` 或慢速 \`ease-in-out\` 替换为 Apple Snappy / Smooth 弹簧曲线。
2. 为按钮加入 \`active:scale-[0.98]\` 物理按压感，为分段控件加入共享滑块过渡。
3. 确认仅动画 \`transform / opacity\`，且保留 \`prefers-reduced-motion\` 回退。

## 8. \`/cupertino colorize\` — 克制色彩与暗色校准
1. 检查全页颜色分布是否贴合 60-30-10（移除刺眼的多彩装饰卡片与紫蓝渐变）。
2. 收敛交互主色至唯一 Accent Tint，并核验暗黑模式下 Accent 明度是否上调（如 \`#0071E3\` → \`#0A84FF\`）。
3. 核验所有状态色是否配有文字或图标说明。

## 9. \`/cupertino audit\` — 28 条确定性代码审计
1. 逐条对照 \`reference/06-anti-slop-detectors.md\` 扫描目标文件。
2. 按严重级别输出诊断报告：
   - **P0 阻断**：对比度失败、暗色失效、卡片套卡片、胶囊墙、装饰呼吸点、左侧粗彩条
   - **P1 严重**：同心圆角失配、缺少 \`tabular-nums\`、热区过小、导航折行
   - **P2 打磨**：字距微调、孤字平衡、文案精炼
3. 直接给出可落地的 Diff 修复方案，征得确认或直接执行修复。

## 10. \`/cupertino critique\` — 四维苹果味设计评审
从 **Clarity（清晰）**、**Deference（顺从）**、**Depth（纵深）**、**Craft（工艺）** 四个维度逐项诊断界面当前最突出的 3 个"非苹果感"破绽，并按影响度排序给出重构优先级。

## 11. \`/cupertino polish\` — 出厂前像素抛光
1. 检查图标与相邻文字的光学对齐与笔画粗细统一（统一使用 \`strokeWidth={1.75}\`）。
2. 统一所有列表缩进分隔线与卡片内边距对齐基线。
3. 检查滚动穿透、吸顶阴影显现时机与 hover 响应手感。

## 12. \`/cupertino harden\` — 边界与无障碍加固
1. 为动态数据视图补全 Empty、Loading（几何匹配骨架屏）、Error 状态。
2. 用超长中英文标题、极窄视口（375px）与键盘 Tab 导航逐一压测，加入 \`truncate\` 与 \`focus-visible\` 焦点环。
3. 验证 Light / Dark 切换瞬间无闪烁、无残留硬编码色块。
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

.apple-focus:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 38%, transparent);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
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
    role: '在动手写 UI 前锁定目标用户、界面模式与唯一主强调色',
    language: 'markdown',
    content: `# PRODUCT.md — 产品语境与设计决策记录

> 由 \`/cupertino init\` 生成，放在项目根目录，确保后续所有页面与组件保持统一苹果味与设计克制。

## 1. 产品定位
- **产品名称**：<填写产品名>
- **核心任务**：<用一句话描述用户来这里完成什么事>
- **目标人群与使用场景**：<桌面高频效率 / 移动碎片阅读 / 展示发布>

## 2. 界面模式（四选一，严禁混用）
- **主模式**：\`Utility\`（备选：\`Showcase\` / \`Reading\` / \`Ambient\`）
- **参考原型**：<如 macOS Notes / Apple.com / Apple Developer Docs>
- **导航骨架**：<240–260px Split View 侧栏 / 3 区顶栏 / 底部 Tab Bar>

## 3. 视觉约束锚点
- **唯一系统强调色（Accent Tint）**：Light \`#0071E3\` · Dark \`#0A84FF\`（占比 ≤ 10%）
- **表面层级策略**：60% 中性画布 + 30% 语义表面 + 1px 发丝线（禁止卡片套卡片）
- **字体策略**：中英混排（中文行高 1.65，≥24px 标题负字距 \`-0.025em\`，所有数值 \`tabular-nums\`）
- **禁止清单**：禁用紫蓝霓虹渐变、静态胶囊标签墙、左侧粗彩条、呼吸绿点、公关废话文案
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
    id: 'readme-md',
    path: 'README.md',
    folder: 'root',
    title: 'README.md',
    subtitle: 'GitHub 仓库首页与多平台 AI 接入指南',
    role: '支持 npx skills add、Claude Code、Cursor、Codex 与通用大模型',
    language: 'markdown',
    content: `# Cupertino Craft

结合 **pbakaus/impeccable** 的模块化 Skill 架构与 **Apple Human Interface Guidelines (HIG)** 设计哲学，让任意未经专门视觉微调的 AI 模型都能稳定产出克制、精准、具备苹果味的界面。

---

## 目录结构（12 份标准 Skill 文件）

\`\`\`text
cupertino-craft/
├── SKILL.md                             # 主入口宪法、8 条量化红线与指令路由
├── README.md                            # 安装与使用说明
├── LICENSE                              # MIT 开源协议
├── ALL-IN-ONE-PROMPT.md                 # 单文件合并版（直粘任意对话模型）
├── reference/
│   ├── 01-philosophy-and-modes.md       # Clarity/Deference/Depth × 4 种界面模式
│   ├── 02-spatial-and-geometry.md       # 同心圆角公式、4pt 网格与 Grouped Inset List
│   ├── 03-typography-and-copy.md        # 中英光学字距、Dynamic Type 与 Apple 微文案
│   ├── 04-color-materials-darkmode.md   # 60-30-10、Vibrancy 材质与暗色抬升
│   ├── 05-motion-and-interaction.md     # WWDC 弹簧物理预设与触控无障碍
│   └── 06-anti-slop-detectors.md        # 28 条确定性反 AI 味硬检测规则
├── commands/
│   └── playbooks.md                     # 12 条 /cupertino 设计调校与审计剧本
└── templates/
    ├── tokens.css                       # 开箱即用的 Light/Dark 语义变量底座
    ├── PRODUCT.template.md              # /cupertino init 产品语境模板
    └── DESIGN.template.md               # /cupertino tokenize 设计系统模板
\`\`\`

---

## 快速安装与使用

### 1. 通过 Agent Skills CLI 安装（上传 GitHub 后）
\`\`\`bash
npx skills add <your-github-username>/cupertino-craft
\`\`\`

### 2. Claude Code / Antigravity / OpenAI Codex 手动安装
\`\`\`bash
# 项目级安装
mkdir -p .claude/skills
cp -r cupertino-craft .claude/skills/cupertino-craft

# 全局安装
cp -r cupertino-craft ~/.claude/skills/cupertino-craft
\`\`\`

### 3. Cursor / Windsurf
将 \`SKILL.md\` 复制为 \`.cursor/rules/cupertino-craft.mdc\`，并在需要精细调校时引用 \`reference/\` 下对应手册。

### 4. 任意通用大模型（ChatGPT / Gemini / DeepSeek / Qwen 网页版）
直接复制 \`ALL-IN-ONE-PROMPT.md\` 粘贴为 System Prompt 或首条对话消息，即可在对话中使用：
- \`/cupertino init 规划一个 macOS 风格的个人财务看板\`
- \`/cupertino clarify 精简当前页面的卡片边框与胶囊标签\`
- \`/cupertino audit 对当前组件执行 28 条反 AI 味审查\`

---

## 致谢与设计灵感
- 架构范式受 [pbakaus/impeccable](https://github.com/pbakaus/impeccable) 启发
- 视觉与交互原则遵循 Apple Human Interface Guidelines (Clarity · Deference · Depth)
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
    'cmd-playbooks',
    'tpl-tokens',
  ];

  const header = `# Cupertino Craft — Complete Self-Contained Design Skill (Single-File Edition)
> 本文件为完整合并版，可直接粘贴到任何 AI 模型的 System Prompt 或首条对话中。
> 请在生成任何 UI 代码前完整遵循以下设计宪法、量化红线与反 AI 味检测规则。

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
