// codex-audit-ignore-file (contains static audit regexes, WCAG contrast math, and demo snippets)
export type AuditSeverity = 'P0' | 'P1' | 'P2';

export interface AuditFinding {
  code: string;
  severity: AuditSeverity;
  line: number;
  column: number;
  title: string;
  fix: string;
}

export interface AuditSummary {
  findings: AuditFinding[];
  p0: number;
  p1: number;
  p2: number;
  score: number;
  passed: boolean;
}

export interface ContrastCheckRow {
  theme: 'light' | 'dark' | 'oled';
  label: string;
  fgToken: string;
  fgHex: string;
  bgToken: string;
  bgHex: string;
  ratio: number;
  min: number;
  passed: boolean;
}

interface LinePatternRule {
  code: string;
  severity: AuditSeverity;
  title: string;
  pattern: RegExp;
  fix: string;
  skipWhen?: (line: string) => boolean;
}

const LINE_RULES: LinePatternRule[] = [
  {
    code: 'CX01',
    severity: 'P0',
    title: '禁止装饰性霓虹渐变与荧光阴影（违背 Codex × Apple 中性克制主轴）',
    pattern: /\b(?:from|via|to)-(?:purple|fuchsia|violet|pink)-[456]00\b|\bshadow-(?:purple|indigo|fuchsia|pink)-500\b/,
    fix: '回归中性单色画布，色彩仅用于单一焦点、暖橙权限态与 Diff 增删信号',
  },
  {
    code: 'CX02',
    severity: 'P0',
    title: '禁止左侧装饰粗彩条 (border-l-2/4/8)',
    pattern: /\bborder-l-(?:2|4|8)\b/,
    fix: '使用 1px 发丝分栏线 (border-l) 或极柔和圆角背景高亮替代粗彩条',
  },
  {
    code: 'CX03',
    severity: 'P0',
    title: '禁止静态装饰闪烁点 (animate-pulse / animate-ping)',
    pattern: /\banimate-(?:pulse|ping)\b/,
    fix: '仅用于真实运行中的 Agent 线程或骨架屏，移除静态装饰闪烁',
    skipWhen: (line) => /running|streaming|skeleton|loading/i.test(line),
  },
  {
    code: 'CX04',
    severity: 'P0',
    title: '硬编码浅色背景/文字缺少主题变量或暗色配对',
    pattern: /\b(?:bg-white|bg-slate-50|bg-gray-50|text-slate-900|text-gray-900)\b/,
    fix: '改用 var(--cx-*) 语义 Token，确保无缝支持亮/暗/OLED 与 4 套热插拔美化包',
    skipWhen: (line) => /\bdark:/.test(line) || /var\(--cx-/.test(line),
  },
  {
    code: 'CX05',
    severity: 'P1',
    title: '禁止粗边框与重阴影叠加（破坏 Apple 精细边缘层次）',
    pattern: /\bborder-[24]\b[^\n"]*\bshadow-(?:lg|xl|2xl)\b|\bshadow-(?:lg|xl|2xl)\b[^\n"]*\bborder-[24]\b/,
    fix: '内容画布保留 1px var(--cx-border) + 空气微阴影，浮层使用 var(--cx-shadow-elevated)',
  },
  {
    code: 'CX06',
    severity: 'P1',
    title: '禁止宽泛 transition-all 或 >= 600ms 拖沓动画（应采用 GPU 合成弹簧曲线 <= 420ms）',
    pattern: /\btransition-all\b|duration-(?:700|1000)\b/,
    fix: '使用 templates/motion.css 中的 3 层人眼物理动效（160ms 微触感 / 240ms 浮层 / 380ms 揭示）',
  },
  {
    code: 'CX07',
    severity: 'P1',
    title: '禁止阻塞式原生 window.alert / window.confirm',
    pattern: /\b(?:window\.)?(?:alert|confirm)\s*\(/,
    fix: '采用非阻塞内联确认或即时生效 + Undo 状态条',
  },
  {
    code: 'CX08',
    severity: 'P1',
    title: '违反 Apple 两层材质铁律：内容层容器禁止套用 backdrop-blur',
    pattern: /<(?:article|li|tr|main|pre|code|table)\b[^>]*\bbackdrop-blur/,
    fix: '玻璃材质仅限功能浮层（命令面板、设置弹层、Toast、悬浮工具条），内容层保持 100% 纯净不透明',
  },
  {
    code: 'CX09',
    severity: 'P1',
    title: '禁止硬编码固定屏幕宽度 (w-[390px] 等)',
    pattern: /\bw-\[(?:375|390|393|414|430)px\]|window\.screen\.width\s*===/,
    fix: '改用弹性分栏布局与容器自适应，避免窗口缩放坍塌',
  },
  {
    code: 'CX10',
    severity: 'P2',
    title: '避免全大写超宽字距营销微标签与公关废话 / ✨',
    pattern: /(?:\buppercase\b[^\n"]*\btracking-widest\b|赋能下一代|无缝赋能|颠覆性体验|✨)/,
    fix: '回归 Codex × Apple 克制精准的产品文案与工程动词',
  },
  {
    code: 'CX13',
    severity: 'P1',
    title: '禁止直接裸用原生 <select>（Windows/Linux 弹出直角黑框极显廉价）',
    pattern: /<select\b/,
    fix: '改用自定义微玻璃 Popover/Listbox 组件（如 CraftSelect，带弹簧涌现、选中对勾与键盘上下键）',
  },
];

export function auditSourceText(code: string): AuditSummary {
  const findings: AuditFinding[] = [];
  const lines = code.split(/\r?\n/);

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
      return;
    }
    for (const rule of LINE_RULES) {
      if (rule.skipWhen?.(rawLine)) continue;
      const match = rule.pattern.exec(rawLine);
      if (match) {
        findings.push({
          code: rule.code,
          severity: rule.severity,
          line: idx + 1,
          column: match.index + 1,
          title: rule.title,
          fix: rule.fix,
        });
      }
    }
  });

  const isCssLike = /@media|:\s*root\b|\.[a-zA-Z_-]+\s*\{/.test(code);
  if (isCssLike && /(?:animation|transition)\s*:/.test(code) && !/prefers-reduced-motion/.test(code)) {
    findings.push({
      code: 'CX11',
      severity: 'P1',
      line: 1,
      column: 1,
      title: 'CSS 缺少 prefers-reduced-motion 无障碍降级',
      fix: '补全 @media (prefers-reduced-motion: reduce) 动画降级规则',
    });
  }
  if (isCssLike && /backdrop-filter\s*:/.test(code) && !/prefers-reduced-transparency/.test(code)) {
    findings.push({
      code: 'CX12',
      severity: 'P1',
      line: 1,
      column: 1,
      title: '使用 backdrop-filter 缺少 prefers-reduced-transparency 无障碍降级',
      fix: '补全 @media (prefers-reduced-transparency: reduce) 不透明实色回退',
    });
  }

  const rank: Record<AuditSeverity, number> = { P0: 0, P1: 1, P2: 2 };
  findings.sort((a, b) => rank[a.severity] - rank[b.severity] || a.line - b.line);

  const p0 = findings.filter((f) => f.severity === 'P0').length;
  const p1 = findings.filter((f) => f.severity === 'P1').length;
  const p2 = findings.filter((f) => f.severity === 'P2').length;
  const score = Math.max(0, 100 - p0 * 20 - p1 * 9 - p2 * 4);

  return { findings, p0, p1, p2, score, passed: p0 === 0 };
}

function parseHex(hex: string): [number, number, number] {
  const clean = hex.trim().replace(/^#/, '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const toLin = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

export function computeContrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(parseHex(fgHex));
  const l2 = relativeLuminance(parseHex(bgHex));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

const THEME_PALETTES: Record<'light' | 'dark' | 'oled', Record<string, string>> = {
  light: {
    '--cx-canvas': '#FFFFFF',
    '--cx-sidebar': '#F5F5F7',
    '--cx-surface': '#FFFFFF',
    '--cx-fg': '#1D1D1F',
    '--cx-muted': '#595960',
    '--cx-subtle': '#6E6E73',
    '--cx-action-bg': '#1D1D1F',
    '--cx-action-fg': '#FFFFFF',
    '--cx-accent': '#0066CC',
    '--cx-warn': '#B25000',
    '--cx-diff-add-fg': '#1A7F37',
    '--cx-diff-del-fg': '#CF222E',
  },
  dark: {
    '--cx-canvas': '#1B1B1E',
    '--cx-sidebar': '#141416',
    '--cx-surface': '#202024',
    '--cx-fg': '#F5F5F7',
    '--cx-muted': '#A1A1A6',
    '--cx-subtle': '#8E8E93',
    '--cx-action-bg': '#F5F5F7',
    '--cx-action-fg': '#141416',
    '--cx-accent': '#409CFF',
    '--cx-warn': '#FF9F43',
    '--cx-diff-add-fg': '#3FB950',
    '--cx-diff-del-fg': '#FF6B6B',
  },
  oled: {
    '--cx-canvas': '#0B0B0D',
    '--cx-sidebar': '#000000',
    '--cx-surface': '#121215',
    '--cx-fg': '#FFFFFF',
    '--cx-muted': '#A8A8AE',
    '--cx-subtle': '#8E8E93',
    '--cx-action-bg': '#FFFFFF',
    '--cx-action-fg': '#000000',
    '--cx-accent': '#409CFF',
    '--cx-warn': '#FF9F43',
    '--cx-diff-add-fg': '#3FB950',
    '--cx-diff-del-fg': '#FF6B6B',
  },
};

const CONTRAST_SPECS = [
  { label: '主文字 / 悬浮画布', fg: '--cx-fg', bg: '--cx-canvas', min: 7.0 },
  { label: '主文字 / 侧边栏', fg: '--cx-fg', bg: '--cx-sidebar', min: 7.0 },
  { label: '次级文字 / 悬浮画布', fg: '--cx-muted', bg: '--cx-canvas', min: 4.5 },
  { label: '辅助标签 / 侧边栏', fg: '--cx-subtle', bg: '--cx-sidebar', min: 4.5 },
  { label: '主操作按钮', fg: '--cx-action-fg', bg: '--cx-action-bg', min: 7.0 },
  { label: '焦点强调色 / 画布', fg: '--cx-accent', bg: '--cx-canvas', min: 4.5 },
  { label: '权限暖橙 / 输入卡', fg: '--cx-warn', bg: '--cx-surface', min: 4.5 },
  { label: 'Diff 新增绿 / 画布', fg: '--cx-diff-add-fg', bg: '--cx-canvas', min: 4.5 },
  { label: 'Diff 删除红 / 画布', fg: '--cx-diff-del-fg', bg: '--cx-canvas', min: 4.5 },
];

export function evaluateThemeContrast(theme: 'light' | 'dark' | 'oled'): ContrastCheckRow[] {
  const palette = THEME_PALETTES[theme];
  return CONTRAST_SPECS.map((spec) => {
    const fgHex = palette[spec.fg];
    const bgHex = palette[spec.bg];
    const ratio = computeContrastRatio(fgHex, bgHex);
    return {
      theme,
      label: spec.label,
      fgToken: spec.fg,
      fgHex,
      bgToken: spec.bg,
      bgHex,
      ratio,
      min: spec.min,
      passed: ratio >= spec.min,
    };
  });
}

export const SAMPLE_BAD_CODE = `<article className="backdrop-blur-xl bg-white border-2 shadow-2xl w-[390px] p-4">
  <div className="border-l-4 border-purple-500 pl-3">
    <span className="uppercase tracking-widest">AI WORKSPACE</span>
    <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
  </div>
  <select className="mt-3"><option>默认直角黑框下拉菜单</option></select>
  <button
    onClick={() => window.confirm('确定丢弃改动吗？')}
    className="mt-4 bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-700"
  >
    立即无缝赋能 ✨
  </button>
</article>`;

export const SAMPLE_FUSION_CODE = `<section className="rounded-[var(--cx-radius-canvas)] border border-[var(--cx-border)] bg-[var(--cx-canvas)] p-4 shadow-[var(--cx-canvas-shadow)]">
  <button
    type="button"
    onClick={handleNewThread}
    className="w-full rounded-[var(--cx-radius-control)] px-2.5 py-1.5 text-left text-[13px] text-[var(--cx-fg)] hover:bg-[var(--cx-hover)] transition-colors duration-100"
  >
    新聊天
  </button>
</section>`;
