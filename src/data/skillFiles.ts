// codex-audit-ignore-file (source-of-truth Markdown skill catalog & CLI script templates)
export interface SkillFile {
  id: string;
  path: string;
  folder: 'root' | 'reference' | 'commands' | 'scripts' | 'templates';
  title: string;
  subtitle: string;
  role: string;
  language: 'markdown' | 'css' | 'javascript' | 'json';
  content: string;
}

const AUDIT_UI_SCRIPT = [
  '#!/usr/bin/env node',
  '/**',
  ' * Cupertino Craft v5.1 (Universal Codex × Apple Fusion) — Deterministic UI Auditor',
  ' * Enforces Codex clarity, Apple two-layer materials, human-eye motion, and accessibility.',
  ' *',
  ' * Usage:',
  ' *   node scripts/audit-ui.mjs <target-dir-or-file> [--strict] [--json]',
  ' */',
  '',
  "import fs from 'node:fs';",
  "import path from 'node:path';",
  '',
  'const args = process.argv.slice(2);',
  "const strict = args.includes('--strict');",
  "const asJson = args.includes('--json');",
  "const targetArg = args.find((a) => !a.startsWith('-')) || 'src';",
  'const targetPath = path.resolve(process.cwd(), targetArg);',
  '',
  "const IGNORED_DIRS = new Set(['node_modules', 'dist', 'build', '.git', '.next', 'coverage']);",
  'const SCAN_EXT = /\\.(?:tsx|jsx|ts|js|vue|svelte|html|css)$/i;',
  '',
  'const LINE_RULES = [',
  '  {',
  "    code: 'CX01',",
  "    severity: 'P0',",
  "    title: '禁止装饰性霓虹渐变与荧光阴影（违背 Codex × Apple 中性克制主轴）',",
  '    pattern: /\\b(?:from|via|to)-(?:purple|fuchsia|violet|pink)-[456]00\\b|\\bshadow-(?:purple|indigo|fuchsia|pink)-500\\b/,',
  "    fix: '回归中性单色画布，色彩仅用于单一焦点、暖橙权限态与语义状态信号',",
  '  },',
  '  {',
  "    code: 'CX02',",
  "    severity: 'P0',",
  "    title: '禁止左侧装饰粗彩条 (border-l-2/4/8)',",
  '    pattern: /\\bborder-l-(?:2|4|8)\\b/,',
  "    fix: '使用 1px 发丝分栏线 (border-l) 或极柔和圆角背景高亮替代粗彩条',",
  '  },',
  '  {',
  "    code: 'CX03',",
  "    severity: 'P0',",
  "    title: '禁止静态装饰闪烁点 (animate-pulse / animate-ping)',",
  '    pattern: /\\banimate-(?:pulse|ping)\\b/,',
  "    fix: '仅用于真实运行中的任务或加载骨架屏，移除静态装饰闪烁',",
  '    skipWhen: (line) => /running|streaming|skeleton|loading/i.test(line),',
  '  },',
  '  {',
  "    code: 'CX04',",
  "    severity: 'P0',",
  "    title: '硬编码浅色背景/文字缺少主题变量或暗色配对',",
  '    pattern: /\\b(?:bg-white|bg-slate-50|bg-gray-50|text-slate-900|text-gray-900)\\b/,',
  "    fix: '改用 var(--cx-*) 语义 Token，确保无缝支持亮/暗/OLED 与热插拔主题',",
  '    skipWhen: (line) => /\\bdark:/.test(line) || /var\\(--cx-/.test(line),',
  '  },',
  '  {',
  "    code: 'CX05',",
  "    severity: 'P1',",
  "    title: '禁止粗边框与重阴影叠加（破坏 Apple 精细边缘层次）',",
  '    pattern: /\\bborder-[24]\\b[^\\n"]*\\bshadow-(?:lg|xl|2xl)\\b|\\bshadow-(?:lg|xl|2xl)\\b[^\\n"]*\\bborder-[24]\\b/,',
  "    fix: '内容画布保留 1px var(--cx-border) + 空气微阴影，浮层使用 var(--cx-shadow-elevated)',",
  '  },',
  '  {',
  "    code: 'CX06',",
  "    severity: 'P1',",
  "    title: '禁止宽泛 transition-all 或 >= 600ms 拖沓动画（应采用 GPU 合成弹簧曲线 <= 420ms）',",
  '    pattern: /\\btransition-all\\b|duration-(?:700|1000)\\b/,',
  "    fix: '使用 templates/motion.css 中的 3 层人眼物理动效（160ms 微触感 / 240ms 浮层 / 380ms 揭示）',",
  '  },',
  '  {',
  "    code: 'CX07',",
  "    severity: 'P1',",
  "    title: '禁止阻塞式原生 window.alert / window.confirm',",
  '    pattern: /\\b(?:window\\.)?(?:alert|confirm)\\s*\\(/,',
  "    fix: '采用非阻塞内联确认或即时生效 + 顶部 HUD 撤销条',",
  '  },',
  '  {',
  "    code: 'CX08',",
  "    severity: 'P1',",
  "    title: '违反 Apple 两层材质铁律：内容层容器禁止套用 backdrop-blur',",
  '    pattern: /<(?:article|li|tr|main|pre|code|table)\\b[^>]*\\bbackdrop-blur/,',
  "    fix: '玻璃材质仅限功能浮层（导航栏、弹窗、术语卡、HUD），内容层保持 100% 纯净不透明',",
  '  },',
  '  {',
  "    code: 'CX09',",
  "    severity: 'P1',",
  "    title: '禁止硬编码固定屏幕宽度 (w-[390px] 等)',",
  '    pattern: /\\bw-\\[(?:375|390|393|414|430)px\\]|window\\.screen\\.width\\s*===/,',
  "    fix: '改用弹性布局与容器自适应，保证 320px–2560px 全屏宽不坍塌',",
  '  },',
  '  {',
  "    code: 'CX10',",
  "    severity: 'P2',",
  "    title: '避免全大写超宽字距营销微标签与公关废话 / ✨',",
  '    pattern: /(?:\\buppercase\\b[^\\n"]*\\btracking-widest\\b|赋能下一代|无缝赋能|颠覆性体验|✨)/,',
  "    fix: '使用通俗、克制、直接明了的现代产品语言',",
  '  },',
  '  {',
  "    code: 'CX13',",
  "    severity: 'P1',",
  "    title: '禁止直接裸用原生 <select>（Windows/Linux 弹出直角黑框极显廉价）',",
  '    pattern: /<select\\b/,',
  "    fix: '改用自定义微玻璃 Popover/Listbox 组件（如 CraftSelect，带弹簧涌现、选中对勾与键盘上下键）',",
  '  },',
  '];',
  '',
  'function collectFiles(entry) {',
  '  if (!fs.existsSync(entry)) return [];',
  '  const stat = fs.statSync(entry);',
  '  if (stat.isFile()) return SCAN_EXT.test(entry) ? [entry] : [];',
  '  const out = [];',
  '  for (const item of fs.readdirSync(entry, { withFileTypes: true })) {',
  '    if (IGNORED_DIRS.has(item.name)) continue;',
  '    const full = path.join(entry, item.name);',
  '    if (item.isDirectory()) out.push(...collectFiles(full));',
  '    else if (SCAN_EXT.test(item.name)) out.push(full);',
  '  }',
  '  return out;',
  '}',
  '',
  'function scanFile(filePath) {',
  "  const text = fs.readFileSync(filePath, 'utf8');",
  "  if (text.includes('codex-audit-ignore-file')) return [];",
  '  const lines = text.split(/\\r?\\n/);',
  '  const findings = [];',
  '',
  '  lines.forEach((rawLine, idx) => {',
  '    const trimmed = rawLine.trim();',
  "    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) return;",
  '    for (const rule of LINE_RULES) {',
  '      if (rule.skipWhen && rule.skipWhen(rawLine)) continue;',
  '      const match = rule.pattern.exec(rawLine);',
  '      if (match) {',
  '        findings.push({',
  '          file: path.relative(process.cwd(), filePath),',
  '          line: idx + 1,',
  '          column: match.index + 1,',
  '          code: rule.code,',
  '          severity: rule.severity,',
  '          title: rule.title,',
  '          fix: rule.fix,',
  '        });',
  '      }',
  '    }',
  '  });',
  '',
  "  if (filePath.endsWith('.css')) {",
  '    if (/(?:animation|transition)\\s*:/.test(text) && !/prefers-reduced-motion/.test(text)) {',
  '      findings.push({',
  '        file: path.relative(process.cwd(), filePath),',
  '        line: 1,',
  '        column: 1,',
  "        code: 'CX11',",
  "        severity: 'P1',",
  "        title: 'CSS 缺少 prefers-reduced-motion 无障碍降级',",
  "        fix: '补全 @media (prefers-reduced-motion: reduce) 动画降级规则',",
  '      });',
  '    }',
  '    if (/backdrop-filter\\s*:/.test(text) && !/prefers-reduced-transparency/.test(text)) {',
  '      findings.push({',
  '        file: path.relative(process.cwd(), filePath),',
  '        line: 1,',
  '        column: 1,',
  "        code: 'CX12',",
  "        severity: 'P1',",
  "        title: '使用 backdrop-filter 缺少 prefers-reduced-transparency 无障碍降级',",
  "        fix: '补全 @media (prefers-reduced-transparency: reduce) 不透明实色回退',",
  '      });',
  '    }',
  '  }',
  '',
  '  return findings;',
  '}',
  '',
  'const files = collectFiles(targetPath);',
  'const findings = files.flatMap(scanFile);',
  "const counts = { P0: 0, P1: 0, P2: 0 };",
  'for (const f of findings) counts[f.severity] += 1;',
  'const failed = counts.P0 > 0 || (strict && counts.P1 > 0);',
  '',
  'if (asJson) {',
  '  console.log(JSON.stringify({ scannedFiles: files.length, counts, passed: !failed, findings }, null, 2));',
  '} else {',
  '  console.log(',
  '    `Cupertino Craft UI Audit (v5.1): ${files.length} files scanned · P0=${counts.P0} P1=${counts.P1} P2=${counts.P2} · ${failed ? \'FAIL\' : \'PASS\'}`',
  '  );',
  '  for (const f of findings) {',
  '    console.log(`  [${f.severity} ${f.code}] ${f.file}:${f.line}:${f.column} — ${f.title}`);',
  '    console.log(`    fix: ${f.fix}`);',
  '  }',
  '}',
  '',
  'process.exit(failed ? 1 : 0);',
].join('\n');

const CONTRAST_SCRIPT = [
  '#!/usr/bin/env node',
  '/**',
  ' * Cupertino Craft v5.1 — Zero-Dependency WCAG 2.1 Contrast Gate',
  ' * Numbers, not adjectives: parses --cx-* tokens across light / dark / oled',
  ' * themes and verifies every semantic foreground/background pair.',
  ' *',
  ' * Usage:',
  ' *   node scripts/contrast.mjs [path/to/tokens.css] [--json]',
  ' */',
  '',
  "import fs from 'node:fs';",
  "import path from 'node:path';",
  "import { fileURLToPath } from 'node:url';",
  '',
  'const __filename = fileURLToPath(import.meta.url);',
  'const __dirname = path.dirname(__filename);',
  '',
  'const args = process.argv.slice(2);',
  "const asJson = args.includes('--json');",
  "const fileArg = args.find((a) => !a.startsWith('-'));",
  "const cssPath = fileArg ? path.resolve(process.cwd(), fileArg) : path.resolve(__dirname, '../templates/tokens.css');",
  '',
  'if (!fs.existsSync(cssPath)) {',
  '  console.error(`Contrast Gate FAIL: file not found -> ${cssPath}`);',
  '  process.exit(1);',
  '}',
  '',
  "const css = fs.readFileSync(cssPath, 'utf8');",
  '',
  'function extractBlockVars(source, selectorRegex) {',
  '  const vars = {};',
  '  let m;',
  '  while ((m = selectorRegex.exec(source)) !== null) {',
  '    const body = m[1];',
  '    const varRe = /(--cx-[a-z0-9-]+)\\s*:\\s*([^;]+);/gi;',
  '    let vm;',
  '    while ((vm = varRe.exec(body)) !== null) {',
  '      vars[vm[1].trim()] = vm[2].trim();',
  '    }',
  '  }',
  '  return vars;',
  '}',
  '',
  'function parseHex(hex) {',
  '  const clean = hex.trim().replace(/^#/, \'\');',
  '  if (!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(clean)) return null;',
  '  const full = clean.length === 3 ? clean.split(\'\').map((c) => c + c).join(\'\') : clean;',
  '  return [',
  '    parseInt(full.slice(0, 2), 16),',
  '    parseInt(full.slice(2, 4), 16),',
  '    parseInt(full.slice(4, 6), 16),',
  '  ];',
  '}',
  '',
  'function luminance([r, g, b]) {',
  '  const toLin = (v) => {',
  '    const s = v / 255;',
  '    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);',
  '  };',
  '  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);',
  '}',
  '',
  'function contrastRatio(fgHex, bgHex) {',
  '  const fg = parseHex(fgHex);',
  '  const bg = parseHex(bgHex);',
  '  if (!fg || !bg) return null;',
  '  const l1 = luminance(fg);',
  '  const l2 = luminance(bg);',
  '  const lighter = Math.max(l1, l2);',
  '  const darker = Math.min(l1, l2);',
  '  return (lighter + 0.05) / (darker + 0.05);',
  '}',
  '',
  'const lightVars = extractBlockVars(css, /(?::root|\\[data-cx-theme="light"\\])[^{]*\\{([\\s\\S]*?)\\}/g);',
  'const darkBase = extractBlockVars(css, /\\[data-cx-theme="dark"\\][^{]*\\{([\\s\\S]*?)\\}/g);',
  'const oledBase = extractBlockVars(css, /\\[data-cx-theme="oled"\\][^{]*\\{([\\s\\S]*?)\\}/g);',
  '',
  'const themes = {',
  '  light: lightVars,',
  '  dark: { ...lightVars, ...darkBase },',
  '  oled: { ...lightVars, ...darkBase, ...oledBase },',
  '};',
  '',
  'const PAIRS = [',
  "  { label: 'Primary text on canvas', fg: '--cx-fg', bg: '--cx-canvas', min: 7.0 },",
  "  { label: 'Primary text on sidebar', fg: '--cx-fg', bg: '--cx-sidebar', min: 7.0 },",
  "  { label: 'Secondary text on canvas', fg: '--cx-muted', bg: '--cx-canvas', min: 4.5 },",
  "  { label: 'Secondary text on sidebar', fg: '--cx-muted', bg: '--cx-sidebar', min: 4.5 },",
  "  { label: 'Subtle label on canvas', fg: '--cx-subtle', bg: '--cx-canvas', min: 4.5 },",
  "  { label: 'Subtle label on sidebar', fg: '--cx-subtle', bg: '--cx-sidebar', min: 4.5 },",
  "  { label: 'Action button text', fg: '--cx-action-fg', bg: '--cx-action-bg', min: 7.0 },",
  "  { label: 'Accent link on canvas', fg: '--cx-accent', bg: '--cx-canvas', min: 4.5 },",
  "  { label: 'Permission warn on surface', fg: '--cx-warn', bg: '--cx-surface', min: 4.5 },",
  "  { label: 'Diff add fg on canvas', fg: '--cx-diff-add-fg', bg: '--cx-canvas', min: 4.5 },",
  "  { label: 'Diff del fg on canvas', fg: '--cx-diff-del-fg', bg: '--cx-canvas', min: 4.5 },",
  '];',
  '',
  'const results = [];',
  'let failures = 0;',
  '',
  'for (const [themeName, vars] of Object.entries(themes)) {',
  '  for (const pair of PAIRS) {',
  '    const fgVal = vars[pair.fg];',
  '    const bgVal = vars[pair.bg];',
  '    const ratio = fgVal && bgVal ? contrastRatio(fgVal, bgVal) : null;',
  '    const passed = ratio !== null && ratio >= pair.min;',
  '    if (!passed) failures += 1;',
  '    results.push({',
  '      theme: themeName,',
  '      label: pair.label,',
  '      fg: `${pair.fg} (${fgVal ?? \'missing\'})`,',
  '      bg: `${pair.bg} (${bgVal ?? \'missing\'})`,',
  '      ratio: ratio ? Number(ratio.toFixed(2)) : null,',
  '      min: pair.min,',
  '      passed,',
  '    });',
  '  }',
  '}',
  '',
  'if (asJson) {',
  '  console.log(JSON.stringify({ file: path.relative(process.cwd(), cssPath), total: results.length, failures, passed: failures === 0, results }, null, 2));',
  '} else {',
  '  console.log(`Cupertino Craft WCAG Contrast Gate: ${results.length} pairs checked across light/dark/oled · failures=${failures} · ${failures === 0 ? \'PASS\' : \'FAIL\'}`);',
  '  for (const r of results) {',
  '    const status = r.passed ? \'PASS\' : \'FAIL\';',
  '    console.log(`  [${status}] ${r.theme.padEnd(5)} | ${r.label.padEnd(28)} | ${r.ratio ?? \'N/A\'}:1 (min ${r.min}:1) | ${r.fg} on ${r.bg}`);',
  '  }',
  '}',
  '',
  'process.exit(failures === 0 ? 0 : 1);',
].join('\n');

const TOKENS_CSS = `/* Cupertino Craft v5.1 — Universal Codex × Apple Fusion Semantic Tokens
 * Drop-in color, elevation, and two-layer material foundation for any web/desktop project.
 * All 33 foreground/background pairs across light / dark / oled verified by scripts/contrast.mjs.
 */

:root,
[data-cx-theme="light"] {
  --cx-bg: #F5F5F7;
  --cx-sidebar: #F5F5F7;
  --cx-canvas: #FFFFFF;
  --cx-surface: #FFFFFF;
  --cx-tray: #F2F2F4;
  --cx-elevated: #EBEBED;
  --cx-hover: rgba(0, 0, 0, 0.042);
  --cx-active: rgba(0, 0, 0, 0.072);

  --cx-fg: #1D1D1F;
  --cx-muted: #595960;
  --cx-subtle: #6E6E73;

  --cx-border: rgba(0, 0, 0, 0.075);
  --cx-border-strong: rgba(0, 0, 0, 0.14);

  --cx-action-bg: #1D1D1F;
  --cx-action-fg: #FFFFFF;
  --cx-accent: #0066CC;
  --cx-accent-soft: rgba(0, 102, 204, 0.09);
  --cx-warn: #B25000;
  --cx-warn-soft: rgba(178, 80, 0, 0.09);

  --cx-diff-add-bg: rgba(26, 127, 55, 0.09);
  --cx-diff-add-fg: #1A7F37;
  --cx-diff-del-bg: rgba(207, 34, 46, 0.09);
  --cx-diff-del-fg: #CF222E;

  --cx-canvas-inset: 8px;
  --cx-radius-canvas: 16px;
  --cx-radius-control: 8px;
  --cx-radius-panel: 14px;
  --cx-radius-tray: 16px;
  --cx-radius-composer: 22px;
  --cx-canvas-shadow: 0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px rgba(0, 0, 0, 0.045);
  --cx-composer-shadow: 0 2px 6px rgba(0, 0, 0, 0.04), 0 12px 32px rgba(0, 0, 0, 0.07);
  --cx-shadow-elevated: 0 18px 48px rgba(0, 0, 0, 0.14), 0 2px 8px rgba(0, 0, 0, 0.06);

  --cx-glass-bg: rgba(252, 252, 254, 0.92);
  --cx-glass-solid: #FFFFFF;
  --cx-glass-rim: rgba(255, 255, 255, 0.92);
  --cx-glass-blur: saturate(180%) blur(20px);

  --cx-hit-desktop: 36px;
  --cx-hit-touch: 44px;

  --cx-font-ui: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Segoe UI", "Microsoft YaHei", sans-serif;
  --cx-font-code: "SF Mono", "JetBrains Mono", "Fira Code", ui-monospace, Consolas, monospace;
}

[data-cx-theme="dark"],
[data-cx-theme="oled"] {
  --cx-bg: #141416;
  --cx-sidebar: #141416;
  --cx-canvas: #1B1B1E;
  --cx-surface: #202024;
  --cx-tray: #17171A;
  --cx-elevated: #28282D;
  --cx-hover: rgba(255, 255, 255, 0.055);
  --cx-active: rgba(255, 255, 255, 0.095);

  --cx-fg: #F5F5F7;
  --cx-muted: #A1A1A6;
  --cx-subtle: #8E8E93;

  --cx-border: rgba(255, 255, 255, 0.09);
  --cx-border-strong: rgba(255, 255, 255, 0.16);

  --cx-action-bg: #F5F5F7;
  --cx-action-fg: #141416;
  --cx-accent: #409CFF;
  --cx-accent-soft: rgba(64, 156, 255, 0.14);
  --cx-warn: #FF9F43;
  --cx-warn-soft: rgba(255, 159, 67, 0.14);

  --cx-diff-add-bg: rgba(63, 185, 80, 0.15);
  --cx-diff-add-fg: #3FB950;
  --cx-diff-del-bg: rgba(255, 107, 107, 0.15);
  --cx-diff-del-fg: #FF6B6B;

  --cx-canvas-shadow: 0 1px 3px rgba(0, 0, 0, 0.32), 0 12px 32px rgba(0, 0, 0, 0.28);
  --cx-composer-shadow: 0 4px 14px rgba(0, 0, 0, 0.35), 0 16px 40px rgba(0, 0, 0, 0.42);
  --cx-shadow-elevated: 0 22px 56px rgba(0, 0, 0, 0.56);

  --cx-glass-bg: rgba(30, 30, 34, 0.92);
  --cx-glass-solid: #202024;
  --cx-glass-rim: rgba(255, 255, 255, 0.16);
}

[data-cx-theme="oled"] {
  --cx-bg: #000000;
  --cx-sidebar: #000000;
  --cx-canvas: #0B0B0D;
  --cx-surface: #121215;
  --cx-tray: #08080A;
  --cx-elevated: #1C1C20;
  --cx-border: rgba(255, 255, 255, 0.12);
  --cx-border-strong: rgba(255, 255, 255, 0.20);
  --cx-fg: #FFFFFF;
  --cx-muted: #A8A8AE;
  --cx-subtle: #8E8E93;
  --cx-action-bg: #FFFFFF;
  --cx-action-fg: #000000;
  --cx-glass-bg: rgba(16, 16, 20, 0.94);
  --cx-glass-solid: #121215;
}

.cx-chrome-glass {
  background-color: var(--cx-glass-bg);
  backdrop-filter: var(--cx-glass-blur);
  -webkit-backdrop-filter: var(--cx-glass-blur);
  box-shadow: inset 0 1px 0 var(--cx-glass-rim), var(--cx-shadow-elevated);
}

@media (prefers-reduced-transparency: reduce) {
  .cx-chrome-glass {
    background-color: var(--cx-glass-solid);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`;

const MOTION_CSS = `/* Cupertino Craft v5.1 — Human-Eye Physics Motion Foundation (Zero Dependencies)
 * 3-tier motion discipline:
 *   1. Micro tactile (160ms)    — button press, spring segmented indicator, crisp hover
 *   2. Overlay emerge (240ms)   — glossary popover, settings modal, top HUD toast
 *   3. Reading reveal (380ms)   — tab panel swap, one-shot scroll reveal (8-12px subtle rise)
 * Only animates GPU-composited transform & opacity; always respects prefers-reduced-motion.
 */

:root {
  --cx-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);
  --cx-ease-spring-bounce: cubic-bezier(0.34, 1.28, 0.64, 1);
  --cx-ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --cx-ease-exit: cubic-bezier(0.4, 0, 1, 1);

  --cx-dur-micro: 160ms;
  --cx-dur-overlay: 240ms;
  --cx-dur-reveal: 380ms;
}

/* Tactile button press feedback */
.cx-pressable {
  transition:
    transform var(--cx-dur-micro) var(--cx-ease-spring),
    background-color var(--cx-dur-micro) var(--cx-ease-spring),
    border-color var(--cx-dur-micro) var(--cx-ease-spring),
    color var(--cx-dur-micro) var(--cx-ease-spring),
    opacity var(--cx-dur-micro) var(--cx-ease-spring);
}

.cx-pressable:active:not(:disabled) {
  transform: scale(0.975);
}

/* Segmented control sliding pill indicator */
.cx-segment-pill {
  transition:
    transform 240ms var(--cx-ease-spring),
    width 240ms var(--cx-ease-spring);
  will-change: transform, width;
}

/* Popover / glossary card spring emergence */
@keyframes cx-popover-in {
  from {
    opacity: 0;
    transform: translateY(6px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.cx-popover-enter {
  animation: cx-popover-in var(--cx-dur-overlay) var(--cx-ease-spring) both;
}

/* Modal / sheet emergence */
@keyframes cx-modal-in {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.cx-modal-enter {
  animation: cx-modal-in 260ms var(--cx-ease-out-expo) both;
}

/* Top HUD toast emergence */
@keyframes cx-hud-in {
  from {
    opacity: 0;
    transform: translate(-50%, -10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0) scale(1);
  }
}

.cx-hud-enter {
  animation: cx-hud-in var(--cx-dur-overlay) var(--cx-ease-spring) both;
}

/* Tab content gentle transition */
@keyframes cx-tab-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.cx-tab-enter {
  animation: cx-tab-in 280ms var(--cx-ease-out-expo) both;
}

/* One-shot scroll reveal */
.cx-reveal {
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity var(--cx-dur-reveal) var(--cx-ease-out-expo),
    transform var(--cx-dur-reveal) var(--cx-ease-out-expo);
}

.cx-reveal[data-visible="true"] {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .cx-reveal {
    opacity: 1;
    transform: none;
  }
  .cx-popover-enter,
  .cx-modal-enter,
  .cx-hud-enter,
  .cx-tab-enter {
    animation: none;
  }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`;

const TYPOGRAPHY_CSS = `/* Cupertino Craft v5.1 — Modern CJK + Latin Typography Foundation
 * 6-level semantic type scale, balanced headings, optimal 60-68ch reading measure,
 * and monospaced tabular numerals for metrics and code.
 */

.cx-text-display {
  font-size: clamp(2.125rem, 4.5vw, 3.25rem);
  line-height: 1.12;
  letter-spacing: -0.032em;
  font-weight: 600;
  text-wrap: balance;
}

.cx-text-title {
  font-size: clamp(1.5rem, 2.6vw, 1.875rem);
  line-height: 1.24;
  letter-spacing: -0.025em;
  font-weight: 600;
  text-wrap: balance;
}

.cx-text-section {
  font-size: 1.125rem;
  line-height: 1.38;
  letter-spacing: -0.018em;
  font-weight: 600;
}

.cx-text-body {
  font-size: 0.96875rem; /* 15.5px — comfortable long-form CJK + Latin reading */
  line-height: 1.72;
  letter-spacing: 0.004em;
  text-wrap: pretty;
}

.cx-text-caption {
  font-size: 0.8125rem; /* 13px */
  line-height: 1.55;
}

.cx-prose {
  max-width: 66ch;
}

.cx-code {
  font-family: var(--cx-font-code);
  font-variant-numeric: tabular-nums;
}`;

const CONTROLS_CSS = `/* Cupertino Craft v5.1 — Comprehensive Native & Niche Control Overrides
 * Eliminates every "uncanny native browser chrome" visual leak:
 *   1. Global thin arrow-less scrollbars & color-scheme alignment
 *   2. Soft ::selection highlight & brand caret-color
 *   3. Mobile tap-highlight removal & crisp :focus-visible ring
 *   4. Chrome/Edge :-webkit-autofill dirty tint elimination
 *   5. Native number spinners, search clear X, <details> marker & <dialog>::backdrop
 *   6. Crafted .cx-input, .cx-checkbox, .cx-radio, .cx-switch, .cx-range primitives
 *   (For dropdowns, NEVER use bare <select> [CX13] — build an accessible .cx-chrome-glass listbox.)
 */

:root,
[data-cx-theme="light"] {
  color-scheme: light;
  --cx-selection-bg: rgba(0, 102, 204, 0.16);
  --cx-scrollbar: rgba(60, 60, 67, 0.22);
  --cx-scrollbar-hover: rgba(60, 60, 67, 0.42);
}

[data-cx-theme="dark"],
[data-cx-theme="oled"] {
  color-scheme: dark;
  --cx-selection-bg: rgba(64, 156, 255, 0.28);
  --cx-scrollbar: rgba(255, 255, 255, 0.18);
  --cx-scrollbar-hover: rgba(255, 255, 255, 0.34);
}

html {
  accent-color: var(--cx-accent);
  scrollbar-width: thin;
  scrollbar-color: var(--cx-scrollbar) transparent;
}

body {
  caret-color: var(--cx-accent);
  -webkit-tap-highlight-color: transparent;
}

::selection {
  background-color: var(--cx-selection-bg);
  color: var(--cx-fg);
}

::-webkit-scrollbar { width: 7px; height: 7px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background-color: var(--cx-scrollbar);
  border-radius: 9999px;
  border: 1.5px solid transparent;
  background-clip: content-box;
}
::-webkit-scrollbar-thumb:hover { background-color: var(--cx-scrollbar-hover); }
::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
::-webkit-scrollbar-corner { background: transparent; }

input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
textarea:-webkit-autofill {
  -webkit-text-fill-color: var(--cx-fg);
  box-shadow: inset 0 0 0 1000px var(--cx-surface);
  transition: background-color 9999s ease-in-out 0s;
}

input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button,
input[type="search"]::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
  margin: 0;
}
input[type="number"] { -moz-appearance: textfield; }

summary::-webkit-details-marker { display: none; }
dialog::backdrop { background-color: rgba(0, 0, 0, 0.36); }

:where(button, a, input, textarea, [role="combobox"], [role="option"], [role="switch"]):focus-visible {
  outline: 2px solid var(--cx-accent);
  outline-offset: 2px;
}

.cx-input {
  border-radius: 10px;
  border: 1px solid var(--cx-border-strong);
  background-color: var(--cx-surface);
  color: var(--cx-fg);
  padding: 0.45rem 0.75rem;
}
.cx-input:focus {
  outline: none;
  border-color: var(--cx-accent);
  box-shadow: 0 0 0 3px var(--cx-accent-soft);
}

.cx-checkbox, .cx-radio {
  appearance: none;
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  border: 1.5px solid var(--cx-border-strong);
  background-color: var(--cx-surface);
  display: inline-grid;
  place-content: center;
  cursor: pointer;
}
.cx-checkbox { border-radius: 6px; }
.cx-radio { border-radius: 9999px; }
.cx-checkbox:checked, .cx-radio:checked {
  background-color: var(--cx-action-bg);
  border-color: var(--cx-action-bg);
}

.cx-switch {
  appearance: none;
  -webkit-appearance: none;
  position: relative;
  width: 38px;
  height: 22px;
  border-radius: 9999px;
  border: 1px solid var(--cx-border-strong);
  background-color: var(--cx-elevated);
  cursor: pointer;
}
.cx-switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 9999px;
  background-color: var(--cx-surface);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
  transition: transform 220ms var(--cx-ease-spring-bounce);
}
.cx-switch:checked { background-color: var(--cx-action-bg); border-color: var(--cx-action-bg); }
.cx-switch:checked::after { background-color: var(--cx-action-fg); transform: translateX(16px); }

.cx-range {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 5px;
  border-radius: 9999px;
  background: var(--cx-elevated);
}
.cx-range::-webkit-slider-thumb {
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  background: var(--cx-surface);
  border: 1.5px solid var(--cx-border-strong);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
}`;

export const SKILL_FILES: SkillFile[] = [
  {
    id: 'skill-md',
    path: 'SKILL.md',
    folder: 'root',
    title: 'SKILL.md',
    subtitle: '通用 Codex × Apple Fusion 总宪法与 4 场景基底路由（v5.1）',
    role: '入口宪法',
    language: 'markdown',
    content: `---
name: cupertino-craft
description: >
  Universal Codex × Apple Fusion frontend design skill (v5.1) for bootstrapping
  robust, modern, human-friendly web and desktop projects across 4 archetypes
  (productivity workbenches, product websites, dashboards, and content/form apps).
  Ships drop-in CSS foundations (tokens.css, motion.css, typography.css), Apple
  two-layer material discipline, human-eye spring motion, dual-persona HIG review,
  WCAG 2.1 contrast verification (scripts/contrast.mjs), and zero-dependency UI
  audit (scripts/audit-ui.mjs).
license: MIT
metadata:
  version: "5.1.0"
  architecture: "universal-codex-x-apple-fusion-foundation"
---

# Cupertino Craft v5.1 · Universal Codex × Apple Fusion Skill

本 Skill 是一套**可直接拿来快速搭建各类现代前端项目的通用基底架构与评审体系**，将 **OpenAI Codex 的清晰效率骨架** 与 **Apple HIG 的空间层次、人眼适配物理动效、舒适中英排版及严谨评审标准** 有机融合。

> **核心理念**：界面要让正常人看着舒服、用着顺手。用纯净画布承载内容，用克制轻玻璃服务浮层，用符合人眼节奏的弹簧微动效提供跟手感，用实算数字守住无障碍与鲁棒性底线。

---

## 0. 开新项目的 4 类通用基底路由

| 项目类型 | 默认结构骨架 | 优先加载手册 |
| :--- | :--- | :--- |
| **效率工具 / AI 工作台** | 柔灰无界侧栏 + 悬浮圆角画布 + 双层输入底座 + 可折叠审阅栏 | \`reference/01-fusion-philosophy-and-layout.md\`, \`reference/02-dual-composer-and-hero.md\` |
| **产品官网 / 展示页** | 置顶微玻璃导航 + 大呼吸感 Hero + 嵌入式活组件展台 + 清晰分节 | \`reference/01-fusion-philosophy-and-layout.md\`, \`reference/08-motion-typography-and-robustness.md\` |
| **数据看板 / 后台管理** | 弹性栅格指标卡 + 等宽 \`tabular-nums\` 表格 + 零弹窗即时撤销 | \`reference/03-diff-review-and-worktree.md\`, \`reference/08-motion-typography-and-robustness.md\` |
| **阅读文档 / 表单设置** | \`60–68ch\` 最佳阅读行宽 + 舒适热区（桌面 ≥ 36px / 移动 ≥ 44px） | \`reference/04-apple-materials-and-accessibility.md\`, \`reference/08-motion-typography-and-robustness.md\` |

---

## 1. 四件套开箱即用 CSS 地基 + 五条绝对红线

起新项目直接拷贝 \`templates/tokens.css\`、\`templates/motion.css\`、\`templates/typography.css\` 与 \`templates/controls.css\`，并严守：

1. **两层材质铁律**：对话、文档、表格、代码等内容层 **100% 不透明**；仅导航浮栏、弹层、下拉菜单、术语卡、HUD 提示使用 \`.cx-chrome-glass\`，且强制配 \`prefers-reduced-transparency\` 实色回退（\`CX08 / CX12\`）。
2. **人眼适配 3 层动效**：微触感 \`160ms\` · 浮层涌现 \`240ms\` · 阅读揭示 \`380ms\`，仅动 \`transform / opacity\`，禁 \`transition-all\` 与 \`>= 600ms\` 拖沓动画，强制配 \`prefers-reduced-motion\`（\`CX06 / CX11\`）。
3. **原生与小众控件全接管（拒绝廉价破功）**：**严禁直接裸用原生 \`<select>\`（\`CX13\`）**，必须采用带弹簧涌现、防溢边定位与完整键盘无障碍的自定义 \`.cx-chrome-glass\` Listbox；同时通过 \`templates/controls.css\` 全局接管滚动条、\`color-scheme\`、\`::selection\`、\`:-webkit-autofill\`、开关/勾选/单选/滑块等全部边缘原生样式。
4. **语义变量与对比度数字底线**：全量消费 \`var(--cx-*)\`（\`CX04\`），通过 \`scripts/contrast.mjs\` 实算亮/暗/OLED 33 组色对（主文 ≥ 7.0:1，次文与信号色 ≥ 4.5:1）。
5. **鲁棒性底线**：所有异步/边界场景必须补全加载骨架、空状态、可恢复错误态、长文本截断（\`min-w-0\`）、IME 组合输入防误提交与无阻塞撤销（\`CX07 / CX09\`）。

---

## 2. 双模态 7 条指令（\`/craft\`，兼容 \`/codex *\`）

完整剧本见 \`commands/playbooks.md\`：

| 指令 | 阶段 | 核心目标 | 按需加载手册 |
| :--- | :--- | :--- | :--- |
| \`/craft init\` | 定地基 | 确定场景骨架、专属签名元素，注入三件套 CSS 地基并核验对比度 | \`reference/01-fusion-philosophy-and-layout.md\`, \`templates/tokens.css\` |
| \`/craft layout\` | 搭结构 | 搭建悬浮实色画布、响应式退化与舒适中英排版行宽 | \`reference/01-fusion-philosophy-and-layout.md\`, \`reference/08-motion-typography-and-robustness.md\` |
| \`/craft composer\` | 调手感 | 落地双层悬浮输入底座、弹性滑块、术语解析弹窗与 3 层物理动效 | \`reference/02-dual-composer-and-hero.md\`, \`templates/motion.css\` |
| \`/craft diff\` | 强审阅 | 搭建高对比 Diff / 数据审阅、行级批注与零弹窗顶部 HUD 撤销 | \`reference/03-diff-review-and-worktree.md\` |
| \`/craft pack\` | 换皮肤 | 挂载 4 套 Layer 1 热插拔美化包、小众控件覆盖与跨端词汇转译 | \`reference/06-polish-pack-and-cross-platform.md\`, \`templates/typography.css\`, \`templates/controls.css\` |
| \`/craft review\` | 做评审 | 启动双人格评审（HIG 规范审查官 + 工作室设计总监）与 5 维透镜 | \`reference/05-dual-persona-review-and-lens.md\`, \`reference/04-apple-materials-and-accessibility.md\` |
| \`/craft audit\` | 过体检 | 运行 \`scripts/contrast.mjs\` + \`scripts/audit-ui.mjs --strict\` 直至全绿 | \`scripts/audit-ui.mjs\`, \`scripts/contrast.mjs\`, \`reference/07-deterministic-audit-and-contrast.md\` |

---

## 3. 确定性交付门禁（全绿方可交付）

\`\`\`bash
node scripts/contrast.mjs templates/tokens.css
node scripts/audit-ui.mjs src --strict
\`\`\`
`,
  },
  {
    id: 'agents-md',
    path: 'AGENTS.md',
    folder: 'root',
    title: 'AGENTS.md',
    subtitle: 'Codex CLI / OpenAI Agent 自动指令',
    role: 'Codex 入口',
    language: 'markdown',
    content: `# AGENTS.md — Cupertino Craft v5.1 (Universal Codex × Apple Fusion)

在新项目或已有仓库中执行 UI 搭建与评审时，遵守：

1. 先读 \`SKILL.md\` 锁定项目场景（工作台 / 官网 / 看板 / 阅读表单），按需加载 1–3 份 \`reference/*.md\`。
2. 直接复用 \`templates/tokens.css\`、\`templates/motion.css\`、\`templates/typography.css\` 三件套地基，全量消费 \`var(--cx-*)\`。
3. 严守两层材质铁律（内容层 100% 不透明，仅浮层用 \`.cx-chrome-glass\`）与 3 层人眼物理动效（160/240/380ms + 降级）。
4. 交付前必须通过双门禁：
   \`\`\`bash
   node scripts/contrast.mjs templates/tokens.css
   node scripts/audit-ui.mjs src --strict
   \`\`\`
`,
  },
  {
    id: 'gemini-md',
    path: 'GEMINI.md',
    folder: 'root',
    title: 'GEMINI.md',
    subtitle: 'Gemini CLI / Antigravity 自动指令',
    role: 'Gemini 入口',
    language: 'markdown',
    content: `# GEMINI.md — Cupertino Craft v5.1 (Universal Codex × Apple Fusion)

执行 UI 架构设计、通用项目基底搭建或界面评审时：
- 以 \`SKILL.md\` 为最高规范，按项目类型路由到对应骨架，复用 \`tokens.css + motion.css + typography.css\` 三件套地基。
- 面向用户的展示文案保持通俗、直白、耐看；专业名词优先采用虚线下划线 + 交互式解析弹窗渐进披露。
- 评审任务执行 \`reference/05-dual-persona-review-and-lens.md\` 的双人格 5 维透镜，修改后必跑 \`contrast.mjs\` 与 \`audit-ui.mjs --strict\`。
`,
  },
  {
    id: 'cursorrules',
    path: '.cursorrules',
    folder: 'root',
    title: '.cursorrules',
    subtitle: 'Cursor / Windsurf IDE 规则文件',
    role: 'IDE 规则',
    language: 'markdown',
    content: `# .cursorrules — Cupertino Craft v5.1 (Universal Codex × Apple Fusion)
- Follow SKILL.md: universal Codex × Apple fusion foundation with drop-in tokens.css, motion.css, and typography.css.
- Two-layer material rule: keep content layers 100% opaque; reserve .cx-chrome-glass strictly for functional chrome overlays with reduced-transparency fallbacks.
- Human-eye motion: use 3-tier GPU-composited spring curves (160ms micro, 240ms overlay, 380ms reveal); avoid transition-all and >= 600ms sluggish animations.
- Typography ergonomics: 6-level CJK+Latin type scale, 15.5px/1.72 comfortable body, 66ch reading measure, tabular-nums for metrics/code, and >= 36px/44px hit targets.
- Verify every semantic color pair with scripts/contrast.mjs and scan source with scripts/audit-ui.mjs src --strict.
`,
  },
  {
    id: 'skill-readme',
    path: 'README.md',
    folder: 'root',
    title: 'Skill README',
    subtitle: '独立分发包说明与快速接入指南',
    role: '分发说明',
    language: 'markdown',
    content: `# Cupertino Craft v5.1 · Universal Codex × Apple Fusion Skill

开箱即用的现代前端设计基底 Skill：包含 4 类通用项目骨架、3 件套零依赖 CSS 地基（\`tokens.css\` / \`motion.css\` / \`typography.css\`）、8 份参考手册、双人格评审流程与 2 份零依赖自动体检脚本。

## 快速校验

\`\`\`bash
node scripts/contrast.mjs templates/tokens.css
node scripts/audit-ui.mjs src --strict
\`\`\`
`,
  },
  {
    id: 'ref-01',
    path: 'reference/01-fusion-philosophy-and-layout.md',
    folder: 'reference',
    title: '01 · 融合哲学与通用空间骨架',
    subtitle: '五大融合法则、悬浮实色画布与 4 类项目结构选型',
    role: '架构与布局',
    language: 'markdown',
    content: `# 01 · Codex × Apple 融合哲学与通用空间骨架

## 1. 五大核心设计哲学

1. **纯净内容优先**：无论做效率工具、产品官网还是数据看板，内容永远是主角；界面退后一步，绝不用装饰渐变和碎卡片抢视线。
2. **悬浮实色层次（Inset Floating Canvas）**：用柔和中性浅灰底色（\`#F5F5F7\` / \`#141416\`）衬托圆角实色内容画布（\`#FFFFFF\` / \`#1B1B1E\`），靠 1px 发丝边线与空气感微阴影自然建立空间纵深。
3. **两层材质铁律**：正文、表格、代码、Diff 100% 不透明；只有置顶导航栏、弹层、术语解释卡、顶部 HUD 提示才用轻磨砂与 \`1px\` 顶部内高光。
4. **色彩克制配给与双字体秩序**：90% 空间保持高级中性灰阶，色彩只留给单一主焦点、暖橙风险提醒与增删/成功状态；正文用人文无衬线，数据与代码用等宽 \`tabular-nums\`。
5. **用数字而非形容词**：对比度、字阶、行宽、热区与动效时长全部有明确数值依据与自动化脚本兜底。

---

## 2. 4 类通用项目基底结构

- **效率工具 / AI 工作台**：顶部极简 Chrome + 248px 无界柔灰侧栏（底部滚动渐隐）+ 16px 圆角悬浮画布 + 可折叠审阅栏。
- **产品官网 / 展示页**：56px 悬浮微玻璃顶栏 + 高留白居中 Hero + 嵌入式活组件展台 + 1120px 精密内容栅格 + 极简页脚。
- **数据看板 / 后台系统**：左侧清爽分组导航 + 顶部指标条（\`tabular-nums\` 对齐）+ 实色圆角表格/图表面板 + 顶部 HUD 非阻塞反馈。
- **阅读文档 / 表单设置**：\`60–68ch\` 最佳阅读行宽 + 清晰章节目录 + 舒适表单热区（桌面 ≥ 36px / 移动 ≥ 44px）+ 渐进披露术语解析弹窗。
`,
  },
  {
    id: 'ref-02',
    path: 'reference/02-dual-composer-and-hero.md',
    folder: 'reference',
    title: '02 · 签名交互组件：双层输入底座与术语弹窗',
    subtitle: '双层悬浮 Composer、高留白 Hero 与虚线术语解析卡',
    role: '签名组件',
    language: 'markdown',
    content: `# 02 · 标志性交互组件：双层悬浮输入底座与术语解析弹窗

## 1. 双层悬浮 Composer（复杂输入场景标杆）

- **上层上下文托盘（\`--cx-tray\`）**：略窄于主输入卡，只展示最关键的“当前环境 + 目标项目”，让用户一眼确认发往何处，避免误操作。
- **下层悬浮输入卡（\`--cx-surface\`）**：\`22px\` 柔和圆角 + 轻柔投影，左下角放置附件与暖橙语义权限提示，右下角收敛模型选择与单色圆形发送键 \`↑\`。
- **折叠过程流**：多步骤执行日志默认折叠为单行摘要，点击平滑展开明细，结论永远前置。

## 2. 虚线下划线 + 弹簧术语解析弹窗（通俗表达利器）

面向大众或跨角色团队的产品官网与文档，避免直接堆砌生硬黑话：
- **表层人话**：主叙事用通俗、直白的日常语言表达价值。
- **渐进披露**：关键专业词下方加精致虚线下划线（\`border-b border-dashed\`），**点击触发**（非烦人的鼠标扫过乱弹）以 \`240ms\` 弹簧动效弹出 \`.cx-chrome-glass\` 解析卡，含「一句话白话 + 为什么让你更舒服 + 对应专业术语」，自动避让视口边缘，按 \`Esc\` 或点击外部轻盈收起。
`,
  },
  {
    id: 'ref-03',
    path: 'reference/03-diff-review-and-worktree.md',
    folder: 'reference',
    title: '03 · 变更审阅、内联批注与零弹窗 Undo',
    subtitle: '高对比审阅面板、行级评论与顶部 HUD 撤销闭环',
    role: '工程审阅',
    language: 'markdown',
    content: `# 03 · 变更审阅、行级批注与零弹窗撤销闭环

## 1. 高对比纯色审阅区

- 变更文件列表采用紧凑等宽字体（\`tabular-nums\`）统计增删数，代码 Diff 主体 100% 实色不透明。
- 悬停行首浮现批注入口，点击后直接在对应行下展开内联输入框，回车即附加批注，零跳转打断。

## 2. 零弹窗即时撤销（替代 window.confirm）

- 严禁使用阻塞式 \`window.confirm / window.alert\`（\`CX07\`）。
- 删除、丢弃、重置等破坏性操作采用**即时生效 + 顶部居中 HUD 提示条（4.5 秒一键撤销）**，既快又安心。
`,
  },
  {
    id: 'ref-04',
    path: 'reference/04-apple-materials-and-accessibility.md',
    folder: 'reference',
    title: '04 · Apple 两层材质与 WCAG 对比度红线',
    subtitle: 'Content vs Chrome 铁律、光学内高光与三重系统降级',
    role: '材质与无障碍',
    language: 'markdown',
    content: `# 04 · Apple 两层材质铁律与 WCAG 无障碍红线

> Apple HIG: *"Don't use Liquid Glass in the content layer… including it in the content layer can result in unnecessary complexity and a confusing visual hierarchy."*

## 1. 内容层 vs 功能浮层

| 层级 | 范围 | 规范 |
| :--- | :--- | :--- |
| **内容层（Content）** | 正文、标题、数据卡片、表格、代码、Diff | **100% 纯净实色不透明**，靠柔和留白、1px 边线与轻阴影建立层次 |
| **功能浮层（Chrome）** | 置顶导航栏、弹层弹窗、术语解析卡、顶部 HUD | 使用 \`.cx-chrome-glass\`（高不透明度 tint + \`saturate(180%) blur(20px)\` + 顶部 \`1px\` 内高光） |

## 2. 三重无障碍底线（全部自动化守护）

1. **减少透明度降级**：\`@media (prefers-reduced-transparency: reduce)\` 回退为不透明实色（\`CX12\`）。
2. **减弱动态降级**：\`@media (prefers-reduced-motion: reduce)\` 归零过渡与关键帧动画（\`CX11\`）。
3. **对比度实算**：主文 ≥ 7.0:1，次级说明/标签/信号色 ≥ 4.5:1，通过 \`scripts/contrast.mjs\` 实算 33 组亮/暗/OLED 语义色对。
`,
  },
  {
    id: 'ref-05',
    path: 'reference/05-dual-persona-review-and-lens.md',
    folder: 'reference',
    title: '05 · 双人格设计评审与 5 维透镜',
    subtitle: 'HIG 规范官 + 工作室设计总监、反模板自检与实算报告',
    role: '设计评审',
    language: 'markdown',
    content: `# 05 · 双人格设计评审与 5 维透镜（\`/craft review\`）

执行 \`/craft review\` 时同时激活两种互补人格：
1. **HIG 规范审查官**：只看实测数字——对比度、热区尺寸、两层材质合规、键盘焦点与系统降级。
2. **独立工作室设计总监**：拒绝平庸模板味——检查是否具备产品专属签名元素、文字是否通俗耐看、能否再删去一个多余元素。

## 五维评审透镜（按优先级）
1. **无障碍与可读性**：对比度 ≥ 4.5:1 / 7.0:1，字阶与行宽不累眼，支持键盘与系统降级。
2. **结构与鲁棒性**：空态/加载/报错齐全，超长文案不撑爆，窄屏到超宽屏都自然。
3. **材质与视觉工艺**：严守内容层不透明、浮层微玻璃；克制配色，无霓虹渐变与重阴影。
4. **现代动效与交互手感**：3 层人眼物理曲线跟手自然，操作零阻塞、破坏性动作带 Undo。
5. **文案清晰度**：说人话，专业词通过虚线弹窗渐进披露，零营销废话。
`,
  },
  {
    id: 'ref-06',
    path: 'reference/06-polish-pack-and-cross-platform.md',
    folder: 'reference',
    title: '06 · 热插拔美化包与跨平台映射',
    subtitle: '4 套零侵入风格预设、codex-theme-v1 与原生等价表',
    role: '美化包与跨端',
    language: 'markdown',
    content: `# 06 · Layer 1 热插拔美化包与跨平台词汇映射

## 1. 4 套零侵入风格预设
1. \`00-cupertino-codex\`（默认）：柔灰衬纯白悬浮画布 + 空气微阴影；
2. \`01-liquid-glass-chrome\`：功能浮层增强 Apple 2026 轻光学磨砂与 \`1px\` 上沿高光；
3. \`02-pure-codex-flat\`：紧致圆角、零投影、1px 发丝硬切深色工程秩序；
4. \`03-obsidian-oled\`：纯黑 \`#000000\` 外框 + \`#0B0B0D\` 主画布，夜间零眩光。

## 2. 跨平台原生等价表

| 设计概念 | Web / Electron / Tauri | SwiftUI / macOS 26+ | Flutter | React Native |
| :--- | :--- | :--- | :--- | :--- |
| **悬浮实色画布** | \`--cx-bg\` + \`rounded-[16px] --cx-canvas\` | \`NavigationSplitView\` + inset 容器 | \`Scaffold\` 灰底 + 圆角实色卡片 | 分栏容器 + 圆角实色 \`View\` |
| **功能浮层微玻璃** | \`.cx-chrome-glass\` + 降级 | 原生 \`.glassEffect()\` | 浮层 \`BackdropFilter\` | \`expo-blur\` |
| **物理弹簧动效** | \`templates/motion.css\` 3 层曲线 | \`.spring(response: 0.3, dampingFraction: 0.85)\` | \`SpringSimulation\` / \`Curves.easeOutCubic\` | \`Animated.spring\` / Reanimated |
| **中英舒适排版** | \`templates/typography.css\` | Dynamic Type + \`.monospacedDigit()\` | \`FontFeature.tabularFigures()\` | \`fontVariant: ['tabular-nums']\` |
`,
  },
  {
    id: 'ref-07',
    path: 'reference/07-deterministic-audit-and-contrast.md',
    folder: 'reference',
    title: '07 · 确定性审计红线与对比度门禁',
    subtitle: 'CX01–CX12 规则表与 contrast.mjs 实算说明',
    role: '门禁规范',
    language: 'markdown',
    content: `# 07 · 确定性审计（CX01–CX12）与 WCAG 对比度门禁

\`\`\`bash
node scripts/contrast.mjs templates/tokens.css
node scripts/audit-ui.mjs src --strict
\`\`\`

| 编号 | 级别 | 拦截项 | 正确做法 |
| :--- | :--- | :--- | :--- |
| **CX01** | P0 | 装饰性霓虹渐变与荧光阴影 | 回归中性画布，仅留单一焦点与语义信号色 |
| **CX02** | P0 | 左侧装饰粗彩条（\`border-l-2/4/8\`） | 用 \`1px\` 发丝线或柔和圆角背景高亮 |
| **CX03** | P0 | 静态装饰闪烁点 | 仅用于真实运行态或加载骨架屏 |
| **CX04** | P0 | 硬编码浅色类名缺主题变量 | 全量使用 \`var(--cx-*)\` 语义变量 |
| **CX05** | P1 | 粗边框与重阴影叠加 | 1px 边线 + 空气感微阴影 |
| **CX06** | P1 | \`transition-all\` 或 \`>= 600ms\` 拖沓动画 | 使用 \`templates/motion.css\` 3 层人眼物理曲线（160–380ms） |
| **CX07** | P1 | 阻塞式 \`window.alert / confirm\` | 即时生效 + 顶部 HUD 撤销条 |
| **CX08** | P1 | 内容层容器滥用 \`backdrop-blur\` | 玻璃仅限功能浮层，内容层 100% 不透明 |
| **CX09** | P1 | 硬编码固定屏幕宽度 | 弹性布局适配 320px–2560px |
| **CX10** | P2 | 超宽全大写标签与公关废话 / \`✨\` | 通俗、克制、直白的现代产品语言 |
| **CX11** | P1 | CSS 含动画缺 \`prefers-reduced-motion\` | 补全减动效媒体查询 |
| **CX12** | P1 | CSS 用 \`backdrop-filter\` 缺 \`prefers-reduced-transparency\` | 补全不透明实色回退 |
| **CX13** | P1 | 直接裸用原生 \`<select>\` 导致廉价直角黑框菜单 | 改用自定义 \`.cx-chrome-glass\` Listbox 组件（支持防溢边与上下键） |
`,
  },
  {
    id: 'ref-08',
    path: 'reference/08-motion-typography-and-robustness.md',
    folder: 'reference',
    title: '08 · 人眼适配动效、舒适中英排版与鲁棒性铁律',
    subtitle: '3 层物理弹簧曲线、6 级字阶行宽与 6 大边界防线',
    role: '动效与鲁棒性',
    language: 'markdown',
    content: `# 08 · 人眼适配物理动效、中英舒适排版与 UI 鲁棒性铁律

本手册确保用本 Skill 搭建的任何项目，不仅第一眼惊艳，而且**长期使用不累眼、极端边界不崩坏**。

---

## 1. 为什么这套动效更符合人眼习惯？

人眼对线性匀速移动（\`linear\`）非常敏感，会觉得“机械、生硬、突兀”；而自然界物体的运动总是**迅速起势、柔和减速落定**。我们统一采用 3 层纯 GPU 合成动效（直接复用 \`templates/motion.css\`）：

| 层级 | 时长与曲线 | 适用场景 | 体感目标 |
| :--- | :--- | :--- | :--- |
| **微触感（Micro）** | \`160ms\` · \`cubic-bezier(0.22, 1, 0.36, 1)\` | 按钮轻按 \`scale(0.975)\`、分段控件弹性滑块、轻悬停 | 像真实物理按键一样跟手、干脆 |
| **浮层涌现（Overlay）** | \`240ms\` · \`cubic-bezier(0.16, 1, 0.3, 1)\` | 术语解析弹窗、设置面板、顶部 HUD 提示 | 轻盈浮出、收起略快、绝不挡路 |
| **阅读揭示（Reveal）** | \`380ms\` · \`cubic-bezier(0.16, 1, 0.3, 1)\` | Tab 切换、区块滚动渐入（仅 \`10–12px\` 微位移且只触发一次） | 顺滑引导视线、绝不眩晕抢戏 |

---

## 2. 现代中英混排舒适规范（直接复用 \`templates/typography.css\`）

- **6 级语义字阶**：Display（\`clamp(2.125rem, 4.5vw, 3.25rem)\`）→ Title → Section → **Body（\`15.5px / 1.72\` 行高，中文不挤、英文不散）** → Caption（\`13px\`）→ Mono 数据（\`tabular-nums\`）。
- **标题平衡断行**：标题启用 \`text-wrap: balance\`，杜绝最后一行只掉出一个孤零零的汉字。
- **最佳阅读行宽**：长段文字容器限制 \`max-width: 66ch\`（约 32–38 个汉字），避免视线从右扫回左时跳行疲劳。
- **舒适点击热区**：桌面端可点击按钮高度 ≥ \`36px\`（紧凑工具条 ≥ \`28px\`），移动端 ≥ \`44px\`。

---

## 3. 通用项目 UI 鲁棒性 6 大防线

用本 Skill 创建新项目基底时，必须同步考虑以下真实边界状态：
1. **加载态（Loading）**：用柔和骨架屏占位，不让页面高度剧烈跳动（零 CLS）。
2. **空状态（Empty）**：高留白居中图标 + 一句直白引导 + 一个明确主操作按钮。
3. **错误与撤销（Error / Undo）**：明确说清原因与恢复路径，破坏性操作一律用顶部 HUD 撤销条。
4. **超长文本防撑爆**：Flex/Grid 子项一律加 \`min-w-0\`，单行标题加 \`truncate\`，按钮文字加 \`whitespace-nowrap\` 防意外折成两行。
5. **弹层防溢边**：悬浮菜单与术语解析弹窗动态检测视口边界，绝不被屏幕边缘裁切。
6. **四重系统适配**：同时经受住浅色、深色/OLED、\`prefers-reduced-motion\` 与 \`prefers-reduced-transparency\` 四重切换考验。

---

## 4. 原生与小众浏览器控件全方位样式覆盖（拒绝一秒破功）

很多页面主布局很高级，却在点开一个下拉菜单、拖一下滚动条、或浏览器自动填充表单时瞬间显得廉价。起新项目必须直接引入 \`templates/controls.css\` 并遵守以下 9 项全覆盖清单：

1. **下拉菜单（禁裸 \`<select>\`，\`CX13\` 强制拦截）**：Windows / Linux 浏览器原生 \`<select>\` 弹层永远是丑陋直角黑框。必须改用自定义 \`.cx-chrome-glass\` 浮层 Listbox（带 \`createPortal\` 防裁切、自动向上/向下翻转、选项副标题、选中对勾与 \`ArrowUp / ArrowDown / Enter / Escape\` 键盘导航）。
2. **全局与局部滚动条**：统一隐藏 Windows 上下三角按钮，设为 7px 极细圆角半透明胶囊，随浅色/深色/OLED 自动换色。
3. **\`color-scheme\` 系统底色同步**：亮色声明 \`color-scheme: light\`、暗色/OLED 声明 \`color-scheme: dark\`，杜绝暗夜模式下系统原生滚动槽和日期控件泛白。
4. **文本选中与输入框光标**：用 \`::selection\` 柔蓝半透明底替代刺眼默认蓝，\`caret-color\` 统一跟随 \`--cx-accent\`。
5. **浏览器自动填充去脏底**：覆盖 \`:-webkit-autofill\` 消除 Chrome/Edge 自动填充账号密码时的土黄/脏蓝底色。
6. **数字与搜索输入框清理**：隐藏 \`input[type="number"]\` 过时的上下微调小箭头与 \`input[type="search"]\` 丑陋蓝叉。
7. **开关 / 勾选 / 单选 / 滑块全精雕**：使用 \`.cx-switch\`（弹性拨动）、\`.cx-checkbox\`（圆角勾选回弹）、\`.cx-radio\`（同心圆）、\`.cx-range\`（细轨带阴影圆钮）替代系统丑表单。
8. **焦点环与移动端防蓝闪**：全局 \`-webkit-tap-highlight-color: transparent\` 消除触屏蓝闪；仅在键盘 \`:focus-visible\` 时呈现 \`2px\` 偏移精致焦点环。
9. **原生 \`<details>\`、\`<dialog>::backdrop\` 与中文 IME 防误发**：消除 \`<summary>\` 丑三角、柔和暗幕遮罩，并在回车提交时务必检查 \`!e.nativeEvent.isComposing\` 防止中文拼音选词误发。
`,
  },
  {
    id: 'playbooks',
    path: 'commands/playbooks.md',
    folder: 'commands',
    title: '7 条双模态指令 Playbooks',
    subtitle: '/craft init|layout|composer|diff|pack|review|audit（兼容 /codex）',
    role: '执行剧本',
    language: 'markdown',
    content: `# /craft 7 条双模态指令执行剧本（兼容 /codex * 别名）

## 阶段一 · 定地基：\`/craft init\`
- 加载：\`reference/01-fusion-philosophy-and-layout.md\` + \`templates/tokens.css\` + \`templates/motion.css\` + \`templates/typography.css\`
- 目标：确定 4 类项目场景之一、锁定专属签名元素、注入三件套 CSS 地基并跑 \`contrast.mjs\`。

## 阶段二 · 搭结构：\`/craft layout\` & \`/craft diff\`
- 加载：\`reference/01-fusion-philosophy-and-layout.md\` + \`reference/08-motion-typography-and-robustness.md\` + \`reference/03-diff-review-and-worktree.md\`
- 目标：搭建悬浮实色画布、响应式退化、6 大鲁棒性状态防线与零弹窗撤销闭环。

## 阶段三 · 调手感：\`/craft composer\` & \`/craft pack\`
- 加载：\`reference/02-dual-composer-and-hero.md\` + \`reference/06-polish-pack-and-cross-platform.md\`
- 目标：接入 3 层人眼物理动效、弹性滑块、虚线术语弹窗、双层输入底座与 4 套热插拔美化包。

## 阶段四 · 审体验与过体检：\`/craft review\` & \`/craft audit\`
- 加载：\`reference/05-dual-persona-review-and-lens.md\` + \`reference/07-deterministic-audit-and-contrast.md\`
- 目标：执行双人格 5 维评审，串行跑通 \`contrast.mjs\` 与 \`audit-ui.mjs --strict\` 直至全绿。
`,
  },
  {
    id: 'audit-script',
    path: 'scripts/audit-ui.mjs',
    folder: 'scripts',
    title: 'audit-ui.mjs',
    subtitle: '零依赖确定性 UI 审计 CLI（CX01–CX12）',
    role: '代码门禁',
    language: 'javascript',
    content: AUDIT_UI_SCRIPT,
  },
  {
    id: 'contrast-script',
    path: 'scripts/contrast.mjs',
    folder: 'scripts',
    title: 'contrast.mjs',
    subtitle: '零依赖 WCAG 2.1 三主题 33 组对比度门禁',
    role: '对比度门禁',
    language: 'javascript',
    content: CONTRAST_SCRIPT,
  },
  {
    id: 'tokens-css',
    path: 'templates/tokens.css',
    folder: 'templates',
    title: 'tokens.css',
    subtitle: '三主题色彩、两层材质与热区语义变量地基',
    role: '色彩地基',
    language: 'css',
    content: TOKENS_CSS,
  },
  {
    id: 'motion-css',
    path: 'templates/motion.css',
    folder: 'templates',
    title: 'motion.css',
    subtitle: '零依赖 3 层人眼适配物理弹簧动效地基',
    role: '动效地基',
    language: 'css',
    content: MOTION_CSS,
  },
  {
    id: 'typography-css',
    path: 'templates/typography.css',
    folder: 'templates',
    title: 'typography.css',
    subtitle: '6 级中英混排字阶、最佳阅读行宽与等宽数字地基',
    role: '排版地基',
    language: 'css',
    content: TYPOGRAPHY_CSS,
  },
  {
    id: 'controls-css',
    path: 'templates/controls.css',
    folder: 'templates',
    title: 'controls.css',
    subtitle: '全局滚动条、autofill、开关/滑块/勾选等小众原生控件全覆盖',
    role: '控件地基',
    language: 'css',
    content: CONTROLS_CSS,
  },
  {
    id: 'codex-theme-json',
    path: 'templates/codex-theme-v1.json',
    folder: 'templates',
    title: 'codex-theme-v1.json',
    subtitle: '兼容官方的主题载荷模板',
    role: '主题模板',
    language: 'json',
    content: JSON.stringify(
      {
        codeThemeId: 'cupertino-codex',
        theme: {
          base: 'light',
          colors: {
            background: '#F5F5F7',
            canvas: '#FFFFFF',
            surface: '#FFFFFF',
            tray: '#F2F2F4',
            foreground: '#1D1D1F',
            muted: '#595960',
            border: 'rgba(0, 0, 0, 0.075)',
            accent: '#0066CC',
            warn: '#B25000',
          },
        },
        variant: 'cupertino-codex-v5.1',
      },
      null,
      2
    ),
  },
  {
    id: 'polish-pack-template',
    path: 'templates/polish-pack.template.json',
    folder: 'templates',
    title: 'polish-pack.template.json',
    subtitle: 'Layer 1 可热插拔美化包标准契约模板',
    role: '美化包契约',
    language: 'json',
    content: JSON.stringify(
      {
        $schema: 'codex-polish-pack-v1',
        id: '01-liquid-glass-chrome',
        name: 'Liquid Glass Chrome',
        baseTheme: 'light',
        neverOverrides: [
          'layout.insetFloatingCanvas',
          'materials.opaqueContentLayer',
          'motion.reducedMotionFallback',
          'accessibility.wcagContrastFloor',
        ],
        tokens: {
          '--cx-glass-bg': 'rgba(252, 252, 254, 0.72)',
          '--cx-glass-blur': 'saturate(190%) blur(24px)',
          '--cx-radius-canvas': '20px',
        },
        codexThemeString:
          'codex-theme-v1:{"codeThemeId":"cupertino-glass","theme":{"base":"light","colors":{"background":"#F2F2F7","surface":"#FFFFFF","foreground":"#1D1D1F"}}}',
      },
      null,
      2
    ),
  },
];

export function buildCombinedSkillMarkdown(): string {
  const header = [
    '# Cupertino Craft v5.1 · Universal Codex × Apple Fusion（All-in-One Prompt）',
    '',
    '> 由 `src/data/skillFiles.ts` 自动聚合生成，包含总宪法、8 份融合与鲁棒性手册、7 条 `/craft` 指令剧本。',
    '',
  ].join('\n');

  const body = SKILL_FILES.filter((f) => f.language === 'markdown' && f.id !== 'skill-readme')
    .map((f) => `\n---\n\n<!-- FILE: ${f.path} -->\n\n${f.content.trim()}`)
    .join('\n');

  return `${header}${body}\n`;
}
