// codex-audit-ignore-file
export interface DiffLine {
  type: 'ctx' | 'add' | 'del';
  lineNo: number;
  text: string;
}

export interface DiffFile {
  path: string;
  status: 'M' | 'A' | 'D';
  added: number;
  removed: number;
  lines: DiffLine[];
}

export interface InlineComment {
  id: string;
  file: string;
  lineNo: number;
  text: string;
}

export interface PolishPack {
  id: string;
  shortName: string;
  name: string;
  badge: string;
  description: string;
  recommendedTheme?: 'light' | 'dark' | 'oled';
  isDefault?: boolean;
  overrides: Record<string, string>;
  codexThemeString: string;
}

export interface CraftCommandSpec {
  id: string;
  command: string;
  alias: string;
  mode: '建造' | '评审' | '门禁';
  title: string;
  summary: string;
  references: string[];
  deliverables: string[];
  cliHint: string;
}

export const SHOWCASE_PROJECTS = [
  'cupertino-craft',
  'acme-studio',
  'aurora-design',
  'ledger-core',
] as const;

export const POLISH_PACKS: PolishPack[] = [
  {
    id: '00-cupertino-codex',
    shortName: 'Cupertino',
    name: '00 · Cupertino Codex（默认融合态）',
    badge: '默认 · 呼吸感',
    description:
      '柔灰底衬托 16px 悬浮圆角纯白画布，配空气微阴影、暖橙权限信号与克制留白，平衡工程密度与空间呼吸感。',
    recommendedTheme: 'light',
    isDefault: true,
    overrides: {},
    codexThemeString:
      'codex-theme-v1:{"codeThemeId":"cupertino-codex","theme":{"base":"light","colors":{"background":"#F5F5F7","canvas":"#FFFFFF","surface":"#FFFFFF","foreground":"#1D1D1F","border":"rgba(0,0,0,0.075)","warn":"#B25000"}}}',
  },
  {
    id: '01-liquid-glass-chrome',
    shortName: 'Liquid Glass',
    name: '01 · Liquid Glass Chrome（精致轻玻璃）',
    badge: 'Apple 2026',
    description:
      '内容层保持 100% 纯净不透明，为导航浮栏、弹层与悬浮托盘注入 1px 上沿内高光与更通透的光学磨砂层次。',
    recommendedTheme: 'light',
    overrides: {
      '--cx-radius-canvas': '20px',
      '--cx-radius-composer': '24px',
      '--cx-glass-blur': 'saturate(190%) blur(24px)',
    },
    codexThemeString:
      'codex-theme-v1:{"codeThemeId":"cupertino-glass","theme":{"base":"light","colors":{"background":"#F2F2F7","canvas":"#FFFFFF","surface":"#FFFFFF","foreground":"#1D1D1F","accent":"#0066CC"}}}',
  },
  {
    id: '02-pure-codex-flat',
    shortName: 'Pure Flat',
    name: '02 · Pure Codex Flat（纯平工程态）',
    badge: '极简硬切',
    description:
      '收紧圆角并移除柔和投影，回归 1px 发丝硬切与高对比深灰秩序，适合高密度代码审阅与极客终端语境。',
    recommendedTheme: 'dark',
    overrides: {
      '--cx-canvas-inset': '0px',
      '--cx-radius-canvas': '8px',
      '--cx-radius-control': '6px',
      '--cx-radius-composer': '14px',
      '--cx-canvas-shadow': 'none',
    },
    codexThemeString:
      'codex-theme-v1:{"codeThemeId":"codex-flat","theme":{"base":"dark","colors":{"background":"#141416","canvas":"#1B1B1E","surface":"#202024","foreground":"#F5F5F7","border":"rgba(255,255,255,0.09)"}}}',
  },
  {
    id: '03-obsidian-oled',
    shortName: 'Obsidian OLED',
    name: '03 · Obsidian OLED（深夜纯黑）',
    badge: 'OLED 低眩光',
    description:
      '纯黑外框衬托深邃 #0B0B0D 画布与细腻亮灰发丝线，所有文本与 Diff 信号色均经实算达标，夜间长时阅读零眩光。',
    recommendedTheme: 'oled',
    overrides: {
      '--cx-radius-canvas': '16px',
      '--cx-radius-composer': '20px',
    },
    codexThemeString:
      'codex-theme-v1:{"codeThemeId":"obsidian-oled","theme":{"base":"oled","colors":{"background":"#000000","canvas":"#0B0B0D","surface":"#121215","foreground":"#FFFFFF","border":"rgba(255,255,255,0.12)"}}}',
  },
];

export const SHOWCASE_DIFFS: DiffFile[] = [
  {
    path: 'templates/tokens.css',
    status: 'M',
    added: 14,
    removed: 5,
    lines: [
      { type: 'ctx', lineNo: 8, text: ':root, [data-cx-theme="light"] {' },
      { type: 'del', lineNo: 9, text: '-  --cx-bg: #0D0D0D; /* flat dark default */' },
      { type: 'del', lineNo: 10, text: '-  --cx-subtle: #9A9A9A; /* 2.8:1 fail */' },
      { type: 'add', lineNo: 9, text: '+  --cx-bg: #F5F5F7; /* Apple soft gray ground */' },
      { type: 'add', lineNo: 10, text: '+  --cx-canvas: #FFFFFF; /* 100% opaque content layer */' },
      { type: 'add', lineNo: 11, text: '+  --cx-subtle: #6E6E73; /* 5.07:1 WCAG AA verified */' },
      { type: 'add', lineNo: 12, text: '+  --cx-warn: #B25000; /* 5.20:1 semantic permission */' },
      { type: 'ctx', lineNo: 13, text: '}' },
    ],
  },
  {
    path: 'components/DualComposer.tsx',
    status: 'A',
    added: 26,
    removed: 0,
    lines: [
      { type: 'add', lineNo: 1, text: '+ <div className="mx-3.5 rounded-t-[16px] bg-[var(--cx-tray)] px-3.5 py-2">' },
      { type: 'add', lineNo: 2, text: '+   <span>此计算机 · Worktree</span>' },
      { type: 'add', lineNo: 3, text: '+   <span className="font-medium text-[var(--cx-fg)]">acme-studio</span>' },
      { type: 'add', lineNo: 4, text: '+ </div>' },
      { type: 'add', lineNo: 5, text: '+ <div className="rounded-[22px] bg-[var(--cx-surface)] shadow-[var(--cx-composer-shadow)]">' },
      { type: 'add', lineNo: 6, text: '+   <textarea placeholder="随心输入..." />' },
      { type: 'add', lineNo: 7, text: '+ </div>' },
    ],
  },
  {
    path: 'scripts/contrast.mjs',
    status: 'A',
    added: 33,
    removed: 0,
    lines: [
      { type: 'add', lineNo: 1, text: '+ // Zero-dependency WCAG 2.1 contrast gate across light / dark / oled' },
      { type: 'add', lineNo: 2, text: '+ const PAIRS = [/* 11 semantic pairs × 3 themes = 33 checks */];' },
      { type: 'add', lineNo: 3, text: '+ process.exit(failures === 0 ? 0 : 1);' },
    ],
  },
];

export const CRAFT_COMMANDS: CraftCommandSpec[] = [
  {
    id: 'cmd-init',
    command: '/craft init',
    alias: '/codex init',
    mode: '建造',
    title: '初始化语义底座与唯一签名元素',
    summary: '先定产品主体与专属 Signature Element，再注入亮/暗/OLED 全套 --cx-* 语义变量并锁定对比度基线。',
    references: ['reference/01-fusion-philosophy-and-layout.md', 'templates/tokens.css'],
    deliverables: ['明确产品核心任务与反模板签名组件', '写入 --cx-* 语义 Token 与双字体栈', '运行 contrast.mjs 验证 33 组色对达标'],
    cliHint: 'node scripts/contrast.mjs templates/tokens.css',
  },
  {
    id: 'cmd-layout',
    command: '/craft layout',
    alias: '/codex layout',
    mode: '建造',
    title: '构建 Inset Floating Canvas 与呼吸空间',
    summary: '建立柔和中性灰底色与悬浮圆角实色主画布的层次反转，落地无界侧栏、滚动边缘渐隐与响应式退化。',
    references: ['reference/01-fusion-philosophy-and-layout.md', 'reference/04-apple-materials-and-accessibility.md'],
    deliverables: ['内容层 100% 不透明、功能浮层克制轻玻璃', '窄屏优雅退化为抽屉布局，杜绝硬编码屏宽', '补齐 prefers-reduced-motion 与 reduced-transparency 降级'],
    cliHint: 'node scripts/audit-ui.mjs src --strict',
  },
  {
    id: 'cmd-composer',
    command: '/craft composer',
    alias: '/codex composer',
    mode: '建造',
    title: '打造双层悬浮输入底座与折叠过程流',
    summary: '用上层上下文托盘消除发错目录风险，下层大圆角输入卡配暖橙语义权限与单行可展开过程摘要。',
    references: ['reference/02-dual-composer-and-hero.md'],
    deliverables: ['双层悬浮 Composer（环境托盘 + 主输入卡）', '高留白空状态 Hero 与原地切换交互', '默认折叠的多步工具执行轨迹'],
    cliHint: '/craft composer --with-hero',
  },
  {
    id: 'cmd-diff',
    command: '/craft diff',
    alias: '/codex diff',
    mode: '建造',
    title: '搭建行级 Diff 审阅与零弹窗 Undo',
    summary: '将代码变更审阅做成无噪点、高对比的纯色阅读体验，支持行首一键内联批注与 4.5s 非阻塞撤销条。',
    references: ['reference/03-diff-review-and-worktree.md'],
    deliverables: ['等宽体 tabular-nums 增删统计与文件树', '悬停行级内联评论发回修订闭环', '严禁 window.confirm，采用即时生效 + Undo HUD'],
    cliHint: '/craft diff --inline-comments',
  },
  {
    id: 'cmd-pack',
    command: '/craft pack',
    alias: '/codex pack',
    mode: '建造',
    title: '封装热插拔美化包与跨端词汇映射',
    summary: '在严守受保护骨架的前提下通过 Layer 1 注入 4 套风格预设，并兼容官方 codex-theme-v1: 载荷导入导出。',
    references: ['reference/06-polish-pack-and-cross-platform.md', 'templates/polish-pack.template.json'],
    deliverables: ['零侵入覆写 --cx-* 语义变量', '提供 Web / SwiftUI / Flutter / RN 跨端等价表', '一键复制与导入 codex-theme-v1: 字符串'],
    cliHint: '/craft pack --export-theme',
  },
  {
    id: 'cmd-review',
    command: '/craft review',
    alias: '/codex review',
    mode: '评审',
    title: '启动双人格评审与 5 维设计透镜',
    summary: '同时切换 HIG 规范审查官（数字底线）与独立工作室设计总监（拒绝平庸模板感），输出带精确替换值的审阅报告。',
    references: ['reference/05-dual-persona-review-and-lens.md', 'reference/04-apple-materials-and-accessibility.md'],
    deliverables: ['按无障碍 → 惯例 → 工艺 → 交互 → 文案顺序审查', '执行反模板三问（默认味 / 减法 / 出处标注）', '输出 file:line、实算对比度与精确修改建议'],
    cliHint: '/craft review --lens=all',
  },
  {
    id: 'cmd-audit',
    command: '/craft audit',
    alias: '/codex audit',
    mode: '门禁',
    title: '执行双零依赖确定性交付门禁',
    summary: '串行跑完 WCAG 2.1 三主题 33 组对比度实算与 CX01–CX12 静态红线扫描，未全绿 PASS 不得宣称交付。',
    references: ['reference/07-deterministic-audit-and-contrast.md', 'scripts/audit-ui.mjs', 'scripts/contrast.mjs'],
    deliverables: ['contrast.mjs 33/33 语义色对实算通过', 'audit-ui.mjs --strict 清零全部 P0 / P1', '自动清理过时产物并完成类型与构建校验'],
    cliHint: 'npm run check',
  },
];

export const CROSS_PLATFORM_ROWS = [
  {
    concept: '悬浮圆角主画布',
    web: 'bg-[var(--cx-bg)] + rounded-[16px] bg-[var(--cx-canvas)]',
    apple: 'NavigationSplitView + inset content container',
    flutter: 'Scaffold grey ground + DecoratedBox(radius: 16)',
  },
  {
    concept: '功能浮层微玻璃',
    web: '.cx-chrome-glass (saturate 180% + blur 20px + fallback)',
    apple: '.glassEffect() / NSVisualEffectView',
    flutter: 'BackdropFilter (chrome overlays only)',
  },
  {
    concept: '双字体精密解耦',
    web: '--cx-font-ui + --cx-font-code (tabular-nums)',
    apple: '.font(.body) + .fontDesign(.monospaced)',
    flutter: 'FontFeature.tabularFigures()',
  },
  {
    concept: '零弹窗撤销反馈',
    web: '顶部 HUD Toast + 4.5s Undo 回调',
    apple: 'Floating HUD + UndoManager',
    flutter: 'SnackBarAction(label: "撤销")',
  },
];
