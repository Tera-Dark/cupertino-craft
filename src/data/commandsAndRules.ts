export type CommandPhase = 'all' | 'shape' | 'steer' | 'review' | 'finish';

export interface CupertinoCommand {
  id: string;
  command: string;
  phase: Exclude<CommandPhase, 'all'>;
  phaseLabel: string;
  title: string;
  impeccableOrigin: string;
  applePrinciple: string;
  summary: string;
  promptExample: string;
  steps: string[];
  beforeOutcome: string;
  afterOutcome: string;
}

export const CUPERTINO_COMMANDS: CupertinoCommand[] = [
  {
    id: 'init',
    command: '/cupertino init',
    phase: 'shape',
    phaseLabel: '规划与设定',
    title: '初始化产品语境与界面模式',
    impeccableOrigin: '源自 Impeccable /init',
    applePrinciple: 'Deference · 场景定位',
    summary: '在编写任何组件前确立产品意图（PRODUCT.md），锁定 4 种界面模式之一与唯一系统主色。',
    promptExample: '/cupertino init 这是一个面向独立摄影师的图库筛选与修图参数记录工具',
    steps: [
      '识别核心用户任务与使用频率，判定为 Utility 或 Ambient 模式',
      '确立 1 个主视觉锚点与 1 个 Accent Tint 主色',
      '输出简洁的 PRODUCT.md 约束后续所有页面不偏航',
    ],
    beforeOutcome: '模型随机拼凑官网风 Hero 与后台表格，风格割裂',
    afterOutcome: '明确锁定 macOS Split View 工具骨架与暗色图库阅读基调',
  },
  {
    id: 'shape',
    command: '/cupertino shape',
    phase: 'shape',
    phaseLabel: '规划与设定',
    title: '信息架构与导航骨架定型',
    impeccableOrigin: '源自 Impeccable /shape',
    applePrinciple: 'Clarity · 空间秩序',
    summary: '先定分栏、导航层数与 Grouped List 结构，杜绝"卡片套卡片"和失衡栅格。',
    promptExample: '/cupertino shape 规划设置中心与多账户账单页的左右分栏结构',
    steps: [
      '确定 240–260px 侧栏 + 主内容区 + 按需 Inspector 布局比例',
      '为每个视图定义最多 3 层视觉权重，剥离低频次要控件',
      '规划表单与配置项的 Grouped Inset List 分组逻辑',
    ],
    beforeOutcome: '满屏平铺 8 个等权重小卡片，用户找不到入口',
    afterOutcome: '清晰的主次路径与呼吸留白，3 秒内定位核心操作',
  },
  {
    id: 'tokenize',
    command: '/cupertino tokenize',
    phase: 'shape',
    phaseLabel: '规划与设定',
    title: '抽取语义化 Apple Token',
    impeccableOrigin: '源自 Impeccable /document & /extract',
    applePrinciple: 'Depth · 语义表面',
    summary: '将散落的硬编码 Hex/Tailwind 颜色收敛为 Light / Dark / Elevated 完整语义 CSS 变量。',
    promptExample: '/cupertino tokenize 把当前项目里的硬编码 slate 色值替换为 Apple 语义变量',
    steps: [
      '建立 Canvas / Surface / Elevated 三级背景与四级 Label 透明度变量',
      '配置 Tailwind v4 @custom-variant dark 防止双主题割裂',
      '导出可直接复用的 tokens.css 底座',
    ],
    beforeOutcome: '切到暗黑模式后出现黑字黑底、卡片层次塌陷',
    afterOutcome: '明暗双态丝滑切换，暗色下越靠前的面板灰度越清晰抬升',
  },
  {
    id: 'clarify',
    command: '/cupertino clarify',
    phase: 'steer',
    phaseLabel: '苹果味调校',
    title: 'Clarity 提纯与去噪',
    impeccableOrigin: '融合 Impeccable /distill + /clarify',
    applePrinciple: 'Clarity · 克制减法',
    summary: '批量剥离多余边框、胶囊徽章墙、装饰图标与公关废话，让界面立刻安静下来。',
    promptExample: '/cupertino clarify 清理首页卡片上多余的状态胶囊和冗长副标题',
    steps: [
      '将所有静态分类/日期胶囊还原为纯文本 + · 分隔符',
      '拆除无意义的嵌套边框与左侧粗彩条，用 24px 留白替代',
      '将按钮与说明文案精简 30%~50%，改用平实动词',
    ],
    beforeOutcome: '每张卡片顶部堆着 3 个彩色圆角徽章与两行形容词废话',
    afterOutcome: '标题直接领衔，安静元数据一行收纳，信息一眼扫清',
  },
  {
    id: 'typeset',
    command: '/cupertino typeset',
    phase: 'steer',
    phaseLabel: '苹果味调校',
    title: '光学排版与中英混排校准',
    impeccableOrigin: '源自 Impeccable /typeset',
    applePrinciple: 'Clarity · 光学字阶',
    summary: '应用 Display 负字距曲线、60–68ch 阅读行宽、孤字平衡与等宽数字对齐。',
    promptExample: '/cupertino typeset 校准数据看板与文章详情页的字体层级和数字对齐',
    steps: [
      '为 ≥24px 标题应用 -0.02em ~ -0.03em 字距与 text-wrap: balance',
      '将所有统计数字、表格列、时间戳强制启用 tabular-nums',
      '收敛字重为 Regular 400 与 Semibold 600 两档主力字重',
    ],
    beforeOutcome: '大标题松散无力、数字列参差不齐、正文横跨 1200px 难阅读',
    afterOutcome: '具备印刷出版物般的紧致标题、对齐数字与舒适阅读节奏',
  },
  {
    id: 'depth',
    command: '/cupertino depth',
    phase: 'steer',
    phaseLabel: '苹果味调校',
    title: '同心圆角、发丝线与表面层级校准',
    impeccableOrigin: '融合 Impeccable /layout + /quieter',
    applePrinciple: 'Depth · 几何与层级',
    summary: '用 r_inner = r_outer - padding 修正所有嵌套圆角，收敛边框阴影叠加并校准暗黑抬升阶梯。',
    promptExample: '/cupertino depth 修正所有弹窗与卡片嵌套圆角，并校准暗色模式的 3 级表面抬升',
    steps: [
      '逐一核对嵌套容器内圆角与 padding 的数学差值',
      '将厚重 drop-shadow + 深色边框替换为 1px 发丝边或极浅底色差',
      '校验暗黑模式下 Elevation = Lighter 灰度递进与顶部微高光边',
    ],
    beforeOutcome: '内外圆角打架形成不均缝隙，暗色下卡片层次完全塌陷',
    afterOutcome: '转角如 CNC 精密铣削般平行同心，空间层级清晰可辨',
  },
  {
    id: 'glass',
    command: '/cupertino glass',
    phase: 'steer',
    phaseLabel: '苹果味调校',
    title: 'Liquid Glass 双层架构与降级校准',
    impeccableOrigin: '源自 Apple 2025+ HIG Liquid Glass',
    applePrinciple: 'Deference · 功能浮层隔离',
    summary: '清理误用在内容卡片的毛玻璃，按 Regular/Clear 匹配浮动功能层并补齐降透明度回退。',
    promptExample: '/cupertino glass 审查当前页的毛玻璃用法，剥离内容层玻璃并补齐降透明度降级',
    steps: [
      '将玻璃材质严格限制在顶栏/侧栏/底部栏/Sheet 等浮动功能层，清除“玻璃套玻璃”',
      '文字区用 Regular、富媒体上用 Clear（亮图加约 35% 暗遮罩），单屏着色主操作 ≤ 1~2 个',
      '配置 prefers-reduced-transparency 与 prefers-contrast: more 实色高对比回退',
    ],
    beforeOutcome: '整页卡片全糊着脏灰毛玻璃，文字对比度崩塌且开启降透明度后失效',
    afterOutcome: '内容层清晰锐利、功能浮层通透轻盈，滚动穿透与无障碍回退无缝衔接',
  },
  {
    id: 'spring',
    command: '/cupertino spring',
    phase: 'steer',
    phaseLabel: '苹果味调校',
    title: 'WWDC 弹簧物理与触觉反馈',
    impeccableOrigin: '融合 Impeccable /animate + /delight',
    applePrinciple: 'Depth · 物理惯性',
    summary: '用 Snappy / Smooth 弹簧曲线取代机械线性过渡，确保 150ms 内即时触感反馈。',
    promptExample: '/cupertino spring 给分段控制器、抽屉展开和主按钮接入苹果弹簧手感',
    steps: [
      '将面板展开切换为 visualDuration: 0.42s, bounce: 0 的 Smooth 弹簧',
      '为分段控件滑块配置可中断 layoutId 弹簧过渡，按钮加 0.98 按压感',
      '确保仅动画 transform / opacity，并补全 prefers-reduced-motion 降级',
    ],
    beforeOutcome: '弹窗生硬弹出或拖沓 600ms，快速点击时动画抽搐',
    afterOutcome: '跟手、克制、零拖泥带水，连续快速操作依然丝滑连贯',
  },
  {
    id: 'colorize',
    command: '/cupertino colorize',
    phase: 'steer',
    phaseLabel: '苹果味调校',
    title: '60-30-10 色比与暗色补偿',
    impeccableOrigin: '源自 Impeccable /colorize',
    applePrinciple: 'Deference · 色彩克制',
    summary: '祛除俗艳紫蓝渐变和花哨配角色，建立 60% 中性画布 + 10% 单一强调色体系。',
    promptExample: '/cupertino colorize 去除暗黑页面的霓虹渐变，重做苹果中性色层级',
    steps: [
      '将过饱和背景收敛为 #F5F5F7（浅）或 #0B0B0D（深）中性画布',
      '全屏收束为 1 个系统强调色，仅落在主 CTA 与激活项',
      '校验暗色下绿/橙/红状态色明度与文字对比度 ≥ 4.5:1',
    ],
    beforeOutcome: '满屏紫蓝荧光渐变与 5 种彩色卡片抢夺视线',
    afterOutcome: '画布沉静，视觉焦点自然落在唯一主操作与核心数据上',
  },
  {
    id: 'audit',
    command: '/cupertino audit',
    phase: 'review',
    phaseLabel: '诊断与审计',
    title: '36 条反 AI Slop 与 HIG 源码审计',
    impeccableOrigin: 'Impeccable /audit × HIG Code Audit',
    applePrinciple: 'Craft · 零容忍门禁',
    summary: '按 P0 / P1 / P2 逐条扫描源码中的非苹果破绽、Liquid Glass 滥用、对比度与宽容度漏洞。',
    promptExample: '/cupertino audit 扫描 src/components/Dashboard.tsx，输出带 path:line 的 P0–P2 整改清单',
    steps: [
      '扫描 36 条确定性规则（嵌套卡片、胶囊墙、内容层毛玻璃、高频确认弹窗、新模板套路等）',
      '实测 WCAG AA 对比度、44px 触控热区、容器自适应与降透明度/减动效降级',
      '输出定位到具体 path:line 且适配当前技术栈的可执行修复 Diff',
    ],
    beforeOutcome: '靠感觉说“好像不够精致”，找不到具体哪一行破坏了质感或无障碍',
    afterOutcome: '精确列出带行号与实测数值的 P0/P1 违规点并一键定向修复',
  },
  {
    id: 'critique',
    command: '/cupertino critique',
    phase: 'review',
    phaseLabel: '诊断与审计',
    title: '五透镜资深设计评审报告',
    impeccableOrigin: 'Impeccable /critique × Apple Five Lenses',
    applePrinciple: '2026 八大原则 · 全面体检',
    summary: '依次通过无障碍、平台惯例、视觉主见、交互宽容度、文案五层透镜，输出专业评审报告。',
    promptExample: '/cupertino critique 用五透镜法评审当前工作台首屏，给出 What/Why/Fix 与值得保留的亮点',
    steps: [
      '确认产品语境、Design Thesis 与当前材料的可验证边界，不臆测无法测量的色值',
      '依次完成 5 大透镜扫描，按 Critical / High / Medium / Low 输出 What / Why / Fix',
      '明确列出 What Works（值得保留的亮点），好设计给简短精准评审，绝不过度挑刺',
    ],
    beforeOutcome: '局部调了颜色但整体流程别扭，或 AI 为凑字数硬编 20 条吹毛求疵的意见',
    afterOutcome: '直击流程与层级根因，保护已有好设计，给出最小改动最大收益的重构顺序',
  },
  {
    id: 'craft',
    command: '/cupertino craft',
    phase: 'review',
    phaseLabel: '诊断与审计',
    title: '工作室主见与反模板化重构',
    impeccableOrigin: '源自 Apple Craft Lens · Improvement Mode',
    applePrinciple: 'Craft & Delight · 拒绝白板化',
    summary: '在不破坏苹果秩序与无障碍底线的前提下，确立唯一产品记忆点，打破新一代 AI 模板味。',
    promptExample: '/cupertino craft 这个页面太像通用白板模板了，结合摄影修图产品气质建立清晰主见',
    steps: [
      '提炼产品一句话 Design Thesis，排查米黄衬线陶土红/暗黑荧光绿/伪 01-02-03 等新模板套路',
      '为页面规划 1 个源自产品本身的 Signature Element（唯一记忆点），其余区域克制退后',
      '执行反默认自检：换一个品类该方案就不应成立，同时保留原生控件习惯与无障碍底线',
    ],
    beforeOutcome: '虽然去掉了紫蓝霓虹，但变成毫无记忆点、换个 Logo 谁都能用的无聊白板',
    afterOutcome: '既克制顺手像原生苹果软件，又有过目不忘的产品专属质感与主见',
  },
  {
    id: 'polish',
    command: '/cupertino polish',
    phase: 'finish',
    phaseLabel: '打磨与交付',
    title: '出厂前像素级精细抛光',
    impeccableOrigin: '源自 Impeccable /polish',
    applePrinciple: 'Craft · 工业级细节',
    summary: '交付前最后一轮微调：统一图标线宽、发丝线缩进、光学居中与微交互细节。',
    promptExample: '/cupertino polish 对全站图标线宽、分隔线对齐和按钮按压反馈做终检抛光',
    steps: [
      '统一图标 strokeWidth（如 1.75）并与相邻文字基线光学对齐',
      '核对列表分隔线左侧缩进是否与文字左边缘严丝合缝',
      '清理任何残留的多余边距、硬阴影或未对齐小数像素',
    ],
    beforeOutcome: '大方向对了，但图标粗细不一、边距略微晃眼',
    afterOutcome: '如原厂原生软件般严丝合缝，经得起 200% 放大检视',
  },
  {
    id: 'harden',
    command: '/cupertino harden',
    phase: 'finish',
    phaseLabel: '打磨与交付',
    title: '边界状态与无障碍加固',
    impeccableOrigin: '源自 Impeccable /harden + /adapt',
    applePrinciple: 'Accessibility · 全场景稳健',
    summary: '补齐空态、骨架屏、超长中英文截断、键盘焦点环与小屏响应式保护。',
    promptExample: '/cupertino harden 补全空状态、长文本截断与移动端 375px 适配',
    steps: [
      '为所有列表与搜索结果补齐友好的 Empty / Loading / Error 视图',
      '用超长标题测试溢出，补齐 truncate 与 min-w-0 保护',
      '确保键盘 Tab 导航拥有清晰苹果蓝焦点环，吸顶区高度 ≤ 15% 视口',
    ],
    beforeOutcome: '数据一长按钮就被挤成两行，空数据时留下一片空白',
    afterOutcome: '极端数据、暗黑切换、窄屏与键盘操作全场景稳如磐石',
  },
];

export interface AntiSlopRule {
  id: string;
  code: string;
  severity: 'P0' | 'P1' | 'P2';
  category: 'geometry' | 'color' | 'typography' | 'chrome' | 'motion' | 'interaction';
  categoryLabel: string;
  title: string;
  whyItMatters: string;
  badCode: string;
  goodCode: string;
}

export const ANTI_SLOP_RULES: AntiSlopRule[] = [
  // A. Geometry & Layout (G01-G06)
  {
    id: 'rule-g01',
    code: 'G01',
    severity: 'P0',
    category: 'geometry',
    categoryLabel: '几何与空间',
    title: '严禁卡片套卡片（用 Grouped Inset List 替代）',
    whyItMatters: '多层圆角边框嵌套会制造严重的视觉牢笼感。Apple 用单一白底分组容器 + 内部 1px 缩进发丝线清晰分隔条目。',
    badCode: `<div className="rounded-2xl border p-5 bg-white shadow">
  <div className="rounded-xl border p-4 mb-3 bg-slate-50">账号安全</div>
  <div className="rounded-xl border p-4 bg-slate-50">同步偏好</div>
</div>`,
    goodCode: `<div className="rounded-[16px] bg-white dark:bg-[#1C1C1E] ring-1 ring-black/[0.06]">
  <div className="px-4 py-3.5">账号安全</div>
  <div className="ml-4 h-px bg-black/[0.08] dark:bg-white/[0.08]" />
  <div className="px-4 py-3.5">同步偏好</div>
</div>`,
  },
  {
    id: 'rule-g02',
    code: 'G02',
    severity: 'P1',
    category: 'geometry',
    categoryLabel: '几何与空间',
    title: '强制遵守同心圆角公式 r_inner = r_outer - padding',
    whyItMatters: '当外容器和内嵌元素使用相同圆角时，斜角处厚度会突然变宽，一眼露出拼凑感。同心圆角让弧线视觉平行。',
    badCode: `<div className="rounded-2xl p-2 bg-slate-100">
  <img className="rounded-2xl" src="..." />
</div>`,
    goodCode: `{/* 外圆角 20px - 内边距 8px = 内圆角 12px */}
<div className="rounded-[20px] p-2 bg-black/[0.04]">
  <img className="rounded-[12px]" src="..." />
</div>`,
  },
  {
    id: 'rule-g03',
    code: 'G03',
    severity: 'P1',
    category: 'geometry',
    categoryLabel: '几何与空间',
    title: '容器外边距必须大于或等于子元素间距（Outer ≥ Inner）',
    whyItMatters: '若内部 gap 比容器 padding 还大，子元素会显得贴壁拥挤，视觉分组关系瞬间解体。',
    badCode: `<div className="p-3 flex flex-col gap-6 rounded-2xl bg-white">...</div>`,
    goodCode: `<div className="p-6 flex flex-col gap-4 rounded-[20px] bg-white">...</div>`,
  },
  {
    id: 'rule-g04',
    code: 'G04',
    severity: 'P0',
    category: 'geometry',
    categoryLabel: '几何与空间',
    title: '所有导航项、按钮、分段控件单行不折行',
    whyItMatters: '任何按钮或顶栏链接折成两行都会瞬间破坏桌面软件的精密感。必须显式加上 whitespace-nowrap shrink-0。',
    badCode: `<button className="px-3 py-2 text-sm">下载完整设计技能包</button>`,
    goodCode: `<button className="px-4 py-2 text-sm whitespace-nowrap shrink-0">
  下载 Skill 包
</button>`,
  },
  {
    id: 'rule-g05',
    code: 'G05',
    severity: 'P1',
    category: 'geometry',
    categoryLabel: '几何与空间',
    title: '核心交互目标触控热区达标（≥ 40px / 移动 ≥ 44px）',
    whyItMatters: '过小的点击热区导致误触与焦躁感。即使图标视觉只有 18px，按钮容器仍应保持舒适点击面积。',
    badCode: `<button className="p-1 text-xs">关闭</button>`,
    goodCode: `<button className="min-h-[40px] min-w-[40px] px-4 py-2 text-[14px]">关闭</button>`,
  },
  {
    id: 'rule-g06',
    code: 'G06',
    severity: 'P2',
    category: 'geometry',
    categoryLabel: '几何与空间',
    title: '按钮水平与垂直内边距保持约 2:1 黄金比例',
    whyItMatters: '上下左右等宽的按钮看起来像笨重方块；水平约为垂直 2 倍的呼吸留白才能呈现苹果按钮的轻盈修长感。',
    badCode: `<button className="p-3 rounded-lg bg-blue-600 text-white">保存</button>`,
    goodCode: `<button className="px-5 py-2.5 rounded-full bg-[#0071E3] text-white">保存</button>`,
  },

  // B. Color & Materials (C01-C07)
  {
    id: 'rule-c01',
    code: 'C01',
    severity: 'P0',
    category: 'color',
    categoryLabel: '色彩与材质',
    title: '杜绝紫蓝霓虹渐变与多色主按钮竞争',
    whyItMatters: '60% 中性冷灰白 + 30% 纯净表面 + 10% 单一强调色，才能让视觉重心稳稳落在内容和唯一主操作上。',
    badCode: `<button className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30">
  立即体验 ✨
</button>`,
    goodCode: `<button className="rounded-full bg-[#0071E3] hover:bg-[#0077ED] active:scale-[0.98] px-5 py-2.5 text-[14px] font-medium text-white transition">
  开始使用
</button>`,
  },
  {
    id: 'rule-c02',
    code: 'C02',
    severity: 'P0',
    category: 'color',
    categoryLabel: '色彩与材质',
    title: '正文与背景对比度严格满足 WCAG AA（≥ 4.5:1）',
    whyItMatters: '浅灰背景配过淡的灰字是常见"伪极简"误区，牺牲可读性永远违背 Clarity 第一原则。',
    badCode: `<p className="text-slate-300 bg-white">次要说明文字几乎看不清</p>`,
    goodCode: `<p className="text-[#1D1D1F]/66 dark:text-[#F5F5F7]/68">清晰柔和且通过 AA 对比度</p>`,
  },
  {
    id: 'rule-c03',
    code: 'C03',
    severity: 'P1',
    category: 'color',
    categoryLabel: '色彩与材质',
    title: '禁止边框与重阴影双重叠加（发丝线或柔影二选一）',
    whyItMatters: '静态卡片同时加粗边框和浓重阴影会显得脏乱沉重；静态表面用 1px 发丝线，仅浮层 Sheet 使用柔和扩散影。',
    badCode: `<div className="rounded-xl border-2 border-slate-300 shadow-2xl bg-white p-6" />`,
    goodCode: `<div className="rounded-[18px] bg-white dark:bg-[#161618] ring-1 ring-black/[0.06] dark:ring-white/[0.08] p-6" />`,
  },
  {
    id: 'rule-c04',
    code: 'C04',
    severity: 'P1',
    category: 'color',
    categoryLabel: '色彩与材质',
    title: '全屏严格收敛为 1 个系统强调色（≤ 10% 面积）',
    whyItMatters: '同时把蓝色、紫色、橙色、绿色铺满按钮和标题会让界面像促销传单；克制使用单一 Accent 才显贵。',
    badCode: `<div className="flex gap-2">
  <button className="bg-blue-600">新建</button>
  <button className="bg-purple-600">导出</button>
  <button className="bg-emerald-600">分享</button>
</div>`,
    goodCode: `<div className="flex gap-2">
  <button className="bg-[#0071E3] text-white">新建</button>
  <button className="bg-black/[0.05] text-[#1D1D1F]">导出</button>
  <button className="bg-black/[0.05] text-[#1D1D1F]">分享</button>
</div>`,
  },
  {
    id: 'rule-c05',
    code: 'C05',
    severity: 'P0',
    category: 'color',
    categoryLabel: '色彩与材质',
    title: '暗黑模式层级越靠前越亮，且强制双态配对',
    whyItMatters: '纯黑死沉且看不清层次。Apple 暗色体系通过 #0B0B0D → #161618 → #242426 → #2C2C2E 的阶梯灰与 1px 高光边构建空间纵深。',
    badCode: `<div className="bg-white text-slate-900 border border-slate-200">
  {/* 忘记写 dark:* 配对 */}
</div>`,
    goodCode: `<div className="bg-white dark:bg-[#1C1C1E] text-[#1D1D1F] dark:text-[#F5F5F7] ring-1 ring-black/[0.06] dark:ring-white/[0.10]">
  明暗双态语义一致
</div>`,
  },
  {
    id: 'rule-c06',
    code: 'C06',
    severity: 'P1',
    category: 'color',
    categoryLabel: '色彩与材质',
    title: '禁止仅靠色相表达状态（必须配文字或语义图标）',
    whyItMatters: '色觉障碍用户无法区分纯红/绿圆点；状态信息必须用清晰文字或明确图形共同表达。',
    badCode: `<span className="inline-block w-3 h-3 rounded-full bg-red-500" />`,
    goodCode: `<span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#D70015] dark:text-[#FF6961]">
  同步失败 · 点击重试
</span>`,
  },
  {
    id: 'rule-c07',
    code: 'C07',
    severity: 'P2',
    category: 'color',
    categoryLabel: '色彩与材质',
    title: 'Vibrancy 毛玻璃必须搭配 saturate(180%) 与内高光',
    whyItMatters: '只写 backdrop-blur-md 会让底层彩色变灰变脏；Apple 的通透秘诀是用 saturate(180%) 提纯透出光色，并加 1px 半透明高光边。',
    badCode: `<header className="bg-white/60 backdrop-blur-md border-b border-gray-300" />`,
    goodCode: `<header className="bg-white/72 dark:bg-[#1C1C1E]/72 backdrop-blur-[20px] backdrop-saturate-[180%] border-b border-black/[0.08] dark:border-white/[0.10]" />`,
  },

  // C. Typography (T01-T06)
  {
    id: 'rule-t01',
    code: 'T01',
    severity: 'P1',
    category: 'typography',
    categoryLabel: '排版与文案',
    title: '大标题强制负字距（-0.02em ~ -0.03em）还原 Display 光学质感',
    whyItMatters: '≥ 24px 的标题如果不收紧 letter-spacing，字符间会出现明显松散空洞，缺乏精密印刷感。',
    badCode: `<h1 className="text-5xl font-bold leading-normal">
  让每个界面都拥有苹果味
</h1>`,
    goodCode: `<h1 className="text-[44px] font-semibold leading-[1.08] tracking-[-0.03em]">
  让每个界面，都有克制的秩序。
</h1>`,
  },
  {
    id: 'rule-t02',
    code: 'T02',
    severity: 'P1',
    category: 'typography',
    categoryLabel: '排版与文案',
    title: '数据、金额、滑块读数强制启用 tabular-nums',
    whyItMatters: '比例数字在变化时会引起整行横向抖动，在表格里小数点无法对齐。等宽数字是苹果仪表盘与计算器的基本素养。',
    badCode: `<span className="text-2xl font-semibold">{radius}px</span>`,
    goodCode: `<span className="text-2xl font-semibold tabular-nums font-mono">{radius}px</span>`,
  },
  {
    id: 'rule-t03',
    code: 'T03',
    severity: 'P2',
    category: 'typography',
    categoryLabel: '排版与文案',
    title: '所有标题开启 text-wrap: balance 防末行孤字',
    whyItMatters: '两行标题第二行只孤零零掉下一个词会破坏对称与阅读节奏，text-wrap: balance 让多行标题分布均匀。',
    badCode: `<h2 className="text-3xl font-semibold">让未经训练的大模型也能设计出苹果味界面</h2>`,
    goodCode: `<h2 className="text-[30px] font-semibold tracking-[-0.025em] text-balance">
  让任何未训练的 AI，都能写出克制的苹果味界面。
</h2>`,
  },
  {
    id: 'rule-t04',
    code: 'T04',
    severity: 'P1',
    category: 'typography',
    categoryLabel: '排版与文案',
    title: '禁止全大写超宽字距微标签大喊大叫',
    whyItMatters: '满屏 10px 全大写字母加宽字距是刻板的 B2B 模板套路，中文界面更应采用自然大小写与柔和灰度。',
    badCode: `<span className="text-[10px] uppercase tracking-[0.25em] text-slate-400">SYSTEM ARCHITECTURE</span>`,
    goodCode: `<span className="text-[13px] font-medium text-black/50 dark:text-white/50">系统架构</span>`,
  },
  {
    id: 'rule-t05',
    code: 'T05',
    severity: 'P2',
    category: 'typography',
    categoryLabel: '排版与文案',
    title: '同屏主力字重收敛至 2 档（Regular 400 + Semibold 600）',
    whyItMatters: '同时混用 Light / Regular / Medium / Semibold / Bold / Black 会让层级变得模糊嘈杂。',
    badCode: `<div className="font-light">说明 <strong className="font-black">重点</strong></div>`,
    goodCode: `<div className="font-normal text-black/65">说明 <strong className="font-semibold text-[#1D1D1F]">重点</strong></div>`,
  },
  {
    id: 'rule-t06',
    code: 'T06',
    severity: 'P1',
    category: 'typography',
    categoryLabel: '排版与文案',
    title: '禁止在标题或背景后叠加低透明幽灵大字水印',
    whyItMatters: '巨大的半透明装饰文字会严重干扰前景正文可读性，属于典型的廉价展示模板习气。',
    badCode: `<div className="relative">
  <span className="absolute text-9xl opacity-5 font-black">FEATURES</span>
  <h2>核心特性</h2>
</div>`,
    goodCode: `<h2 className="text-[28px] font-semibold tracking-[-0.025em]">核心特性</h2>`,
  },

  // D. Anti-Clutter & Chrome (A01-A06)
  {
    id: 'rule-a01',
    code: 'A01',
    severity: 'P0',
    category: 'chrome',
    categoryLabel: '去装饰与克制',
    title: '静态元数据彻底去胶囊化（Zero-Pill）',
    whyItMatters: 'AI 最爱把日期、分类、状态全都包进五颜六色的圆角小胶囊里。纯文本 + 中圆点分隔符不仅更干净，还能让真正可点击的按钮脱颖而出。',
    badCode: `<div className="flex gap-2">
  <span className="rounded-full bg-blue-50 text-blue-600 px-2.5 py-0.5 text-xs">HIG</span>
  <span className="rounded-full bg-emerald-50 text-emerald-600 px-2.5 py-0.5 text-xs">已更新</span>
</div>`,
    goodCode: `<div className="flex items-center gap-2 text-[13px] text-black/50 dark:text-white/50">
  <span>HIG 规范</span>
  <span aria-hidden="true">·</span>
  <span>2026 年更新</span>
</div>`,
  },
  {
    id: 'rule-a02',
    code: 'A02',
    severity: 'P0',
    category: 'chrome',
    categoryLabel: '去装饰与克制',
    title: '禁止卡片左侧 4px 粗彩条（border-l-4）',
    whyItMatters: '厚重的彩色左竖线是典型的模板后台与 AI 提示框套路，在 Apple 原生设计语言中几乎绝迹。用柔和底色或极细环边表达分区。',
    badCode: `<div className="border-l-4 border-indigo-500 bg-indigo-50/50 p-4 rounded-r-lg">
  提示：请先检查对比度
</div>`,
    goodCode: `<div className="rounded-[12px] bg-[#0071E3]/[0.06] dark:bg-[#0A84FF]/[0.12] px-4 py-3 text-[14px]">
  提示：请先检查正文与背景对比度是否达到 4.5:1。
</div>`,
  },
  {
    id: 'rule-a03',
    code: 'A03',
    severity: 'P0',
    category: 'chrome',
    categoryLabel: '去装饰与克制',
    title: '禁止静态标题旁的呼吸绿点与假系统遥测',
    whyItMatters: '在静态页面放闪烁绿点或 "ONLINE // LATENCY 12ms" 会瞬间把作品拉回廉价 AI 模板。动态指示点只用于真实实时连接。',
    badCode: `<div className="flex items-center gap-2">
  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
  <span className="font-mono text-xs">// SYSTEM ONLINE v4.2</span>
</div>`,
    goodCode: `<h2 className="text-[22px] font-semibold tracking-[-0.02em]">
  实时交互实验台
</h2>`,
  },
  {
    id: 'rule-a04',
    code: 'A04',
    severity: 'P1',
    category: 'chrome',
    categoryLabel: '去装饰与克制',
    title: '禁止代码注释风标题前缀（// 01、>_、FEAT_01）',
    whyItMatters: '伪极客代码符号前缀会制造不必要的机械感；若需序号请使用自然编辑体（01. 空间与几何）。',
    badCode: `<h3 className="font-mono">// 01_DESIGN_SYSTEM</h3>`,
    goodCode: `<h3 className="text-[18px] font-semibold">01. 空间与几何秩序</h3>`,
  },
  {
    id: 'rule-a05',
    code: 'A05',
    severity: 'P1',
    category: 'chrome',
    categoryLabel: '去装饰与克制',
    title: '禁止摆放无绑定事件的假装饰图标与空搜索框',
    whyItMatters: '点不动的通知铃铛、假齿轮、空搜索栏会立刻摧毁用户对软件可靠性的信任。每一个渲染的控件必须真实可用。',
    badCode: `<button><Bell className="w-4 h-4" /></button> {/* 无 onClick */}`,
    goodCode: `{/* 仅保留有真实交互闭环的操作按钮 */}
<button type="button" onClick={handleDownloadZip}>下载 Skill 包</button>`,
  },
  {
    id: 'rule-a06',
    code: 'A06',
    severity: 'P1',
    category: 'chrome',
    categoryLabel: '去装饰与克制',
    title: '顶栏严格遵守 3 区契约（单行品牌 — 4~5 导航 — 1 主操作）',
    whyItMatters: '不要在顶栏塞入副标徽章、多组模式开关和 3 个并排按钮；保持顶栏 52–56px 轻盈克制，把次级开关放到内容区工具栏。',
    badCode: `<header>
  <div>Brand <span>v2.0</span> <span>Beta</span></div>
  <nav>8 个链接...</nav>
  <div><button>登录</button><button>试用</button><button>联系</button></div>
</header>`,
    goodCode: `<header className="h-14 flex items-center justify-between gap-8">
  <a className="font-semibold whitespace-nowrap">Cupertino Craft</a>
  <nav className="flex gap-7">5 个单行导航</nav>
  <button className="rounded-full bg-[#0071E3] text-white whitespace-nowrap">下载 Skill 包</button>
</header>`,
  },

  // E. Motion & Copy (M01-M03)
  {
    id: 'rule-m01',
    code: 'M01',
    severity: 'P1',
    category: 'motion',
    categoryLabel: '动效与交互',
    title: '仅动画合成层属性（transform / opacity），接入弹簧曲线',
    whyItMatters: '对 height/margin 做动画会引发掉帧重排；使用 transform + opacity 配合 Apple Snappy/Smooth 弹簧才能达到 120Hz 顺滑感。',
    badCode: `<div className="transition-all duration-700 ease-linear hover:mt-2" />`,
    goodCode: `<div className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]" />`,
  },
  {
    id: 'rule-m02',
    code: 'M02',
    severity: 'P1',
    category: 'motion',
    categoryLabel: '动效与交互',
    title: '全局样式必须响应 prefers-reduced-motion 无障碍降级',
    whyItMatters: '对前庭敏感的用户而言，大幅位移动画会引起不适。这是 Apple 全平台无障碍设计的基本底线。',
    badCode: `/* 未处理 reduced-motion，强制播放所有弹簧与缩放动画 */`,
    goodCode: `@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`,
  },
  {
    id: 'rule-m03',
    code: 'M03',
    severity: 'P2',
    category: 'motion',
    categoryLabel: '动效与交互',
    title: '清除公关废话文案与滥用 ✨ 表情，改用平实动词',
    whyItMatters: '“赋能 / 无缝 / 颠覆性 / 下一代 ✨” 是最响亮的 AI 身份警报。苹果文案永远简短、诚实、直指动作结果，且全流程保持同一动词。',
    badCode: `<button>立即无缝赋能您的下一代智能体验 ✨</button>`,
    goodCode: `<button>下载 Skill 包</button>`,
  },

  // F. Liquid Glass, Interaction Forgiveness & Anti-Template Craft (I01-I08)
  {
    id: 'rule-i01',
    code: 'I01',
    severity: 'P0',
    category: 'interaction',
    categoryLabel: '液态玻璃与交互',
    title: '严禁将 Liquid Glass / 毛玻璃放在内容层或玻璃套玻璃',
    whyItMatters: 'Apple 2025+ HIG 严格划分内容层与功能层：玻璃只属于浮于内容之上的顶栏、侧栏、底栏与 Sheet，放到内容卡片或列表行上会彻底破坏层次与可读性。',
    badCode: `<div className="backdrop-blur-xl bg-white/30 rounded-2xl p-5">
  <div className="backdrop-blur-md bg-white/40 rounded-xl p-4">列表内容</div>
</div>`,
    goodCode: `{/* 功能浮层使用 Liquid Glass，下方内容卡片保持干净实色表面 */}
<header className="apple-liquid-glass-regular sticky top-0 z-40">顶栏</header>
<section className="rounded-[16px] bg-white dark:bg-[#161618] p-5">列表内容</section>`,
  },
  {
    id: 'rule-i02',
    code: 'I02',
    severity: 'P0',
    category: 'interaction',
    categoryLabel: '液态玻璃与交互',
    title: '必须响应降低透明度与增强对比度无障碍降级',
    whyItMatters: '只处理 prefers-reduced-motion 不够。开启系统“降低透明度”或“增强对比度”时，半透明玻璃必须平滑回退为实色表面与清晰边线。',
    badCode: `.glass-bar {
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(24px);
}`,
    goodCode: `@media (prefers-reduced-transparency: reduce) {
  .glass-bar {
    background: var(--surface-elevated);
    backdrop-filter: none;
    border-color: var(--separator-strong);
  }
}`,
  },
  {
    id: 'rule-i03',
    code: 'I03',
    severity: 'P1',
    category: 'interaction',
    categoryLabel: '液态玻璃与交互',
    title: '禁止按硬编码设备宽度写死布局（基于可用空间自适应）',
    whyItMatters: '写死 390px 屏幕宽或按设备类型硬分支会在分屏、平板、折叠屏或窗口缩放时瞬间错乱；始终依赖流式网格、容器查询或 Size Classes。',
    badCode: `const isPhone = window.screen.width === 390;
return <div className="w-[390px] fixed left-0">{/* 固定宽度 */}</div>;`,
    goodCode: `<div className="@container w-full max-w-[1200px] mx-auto grid grid-cols-1 @md:grid-cols-2 gap-5">
  {/* 跟随可用容器空间流式切换 */}
</div>`,
  },
  {
    id: 'rule-i04',
    code: 'I04',
    severity: 'P1',
    category: 'interaction',
    categoryLabel: '液态玻璃与交互',
    title: '可撤销操作禁用确认弹窗（用 Undo 替代高频 Alert）',
    whyItMatters: 'Apple 自 1992 HIG 便强调“高频弹窗意味着流程有缺陷”。归档、移除等可恢复操作应直接执行并给出 Undo 撤回条，确认框仅留给不可逆高危操作。',
    badCode: `function handleArchive(id: string) {
  if (window.confirm('确定要归档这条记录吗？')) archive(id);
}`,
    goodCode: `function handleArchive(id: string) {
  archive(id);
  showToast('已归档', { actionLabel: '撤销', onAction: () => restore(id) });
}`,
  },
  {
    id: 'rule-i05',
    code: 'I05',
    severity: 'P1',
    category: 'interaction',
    categoryLabel: '液态玻璃与交互',
    title: '不可用命令应置灰而非突然隐藏（保持感知稳定性）',
    whyItMatters: '突然把按钮或菜单项从布局中抽走会导致元素跳动并让用户怀疑功能消失；保持位置固定、降低透明度置灰并提示原因才符合桌面与移动直觉。',
    badCode: `{canExport && <button onClick={exportFile}>导出报告</button>}`,
    goodCode: `<button
  type="button"
  disabled={!canExport}
  title={!canExport ? '请先选择至少 1 条记录' : undefined}
  className="disabled:opacity-40 disabled:cursor-not-allowed"
>
  导出报告
</button>`,
  },
  {
    id: 'rule-i06',
    code: 'I06',
    severity: 'P1',
    category: 'interaction',
    categoryLabel: '液态玻璃与交互',
    title: '警惕新一代“伪高级 AI 模板”与无顺序意义的 01/02/03 编号',
    whyItMatters: '无产品依据的米黄高对比衬线+陶土红、暗黑荧光酸绿、零圆角满屏发丝线报纸分栏，以及给并列卡片强加 01/02/03 序号，都是换汤不换药的新 AI 模板味。',
    badCode: `<div className="bg-[#F6F1E7] font-serif border border-black rounded-none">
  <span className="text-[#C85A32]">01 // 我们的核心优势</span>
</div>`,
    goodCode: `{/* 仅在真实步骤流程使用序号；其余区域依据产品材质与任务自然表达 */}
<section className="rounded-[20px] bg-white dark:bg-[#161618] p-7">
  <h3 className="text-[18px] font-semibold">核心能力</h3>
</section>`,
  },
  {
    id: 'rule-i07',
    code: 'I07',
    severity: 'P1',
    category: 'interaction',
    categoryLabel: '液态玻璃与交互',
    title: '生成式 AI 交互必须透明披露、可微调、可撤回',
    whyItMatters: '符合 Apple Responsibility 与 Agency 原则：用户必须知道内容由 AI 生成，能够随时停止、修改或回退，且任何不可逆外部操作前必须征得确认。',
    badCode: `{/* AI 自动改写并直接发送，无预览、无停止、无撤回 */}
<button onClick={() => aiRewriteAndSendEmail()}>AI 一键处理</button>`,
    goodCode: `<div className="space-y-3">
  <p className="text-[12.5px] text-black/50 dark:text-white/50">AI 草稿 · 发送前请核对关键信息</p>
  <div className="flex gap-2">
    <button onClick={confirmSend}>确认发送</button>
    <button onClick={revertDraft}>恢复原稿</button>
  </div>
</div>`,
  },
  {
    id: 'rule-i08',
    code: 'I08',
    severity: 'P2',
    category: 'interaction',
    categoryLabel: '液态玻璃与交互',
    title: '表单与数据录入优先“选择而非打字”并支持动态校验',
    whyItMatters: '遵循 Apple 平衡输入与回报原则：用分段控件、选择器与合理默认值降低输入负担，并在失焦或输入时就地内联提示修复方法。',
    badCode: `<input placeholder="请输入周期（如：按月/按年）" />
{/* 全部等点提交后再弹 alert("表单格式错误") */}`,
    goodCode: `<SegmentedControl options={['按月结算', '按年结算']} value={cycle} onChange={setCycle} />
{error && <p role="alert" className="text-[13px] text-[#D70015]">{error}</p>}`,
  },
];
