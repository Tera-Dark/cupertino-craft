#!/usr/bin/env node
/**
 * Cupertino Craft v5.1 (Universal Codex × Apple Fusion) — Deterministic UI Auditor
 * Enforces Codex clarity, Apple two-layer materials, human-eye motion, and accessibility.
 *
 * Usage:
 *   node scripts/audit-ui.mjs <target-dir-or-file> [--strict] [--json]
 */

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const asJson = args.includes('--json');
const targetArg = args.find((a) => !a.startsWith('-')) || 'src';
const targetPath = path.resolve(process.cwd(), targetArg);

const IGNORED_DIRS = new Set(['node_modules', 'dist', 'build', '.git', '.next', 'coverage']);
const SCAN_EXT = /\.(?:tsx|jsx|ts|js|vue|svelte|html|css)$/i;

const LINE_RULES = [
  {
    code: 'CX01',
    severity: 'P0',
    title: '禁止装饰性霓虹渐变与荧光阴影（违背 Codex × Apple 中性克制主轴）',
    pattern: /\b(?:from|via|to)-(?:purple|fuchsia|violet|pink)-[456]00\b|\bshadow-(?:purple|indigo|fuchsia|pink)-500\b/,
    fix: '回归中性单色画布，色彩仅用于单一焦点、暖橙权限态与语义状态信号',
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
    fix: '仅用于真实运行中的任务或加载骨架屏，移除静态装饰闪烁',
    skipWhen: (line) => /running|streaming|skeleton|loading/i.test(line),
  },
  {
    code: 'CX04',
    severity: 'P0',
    title: '硬编码浅色背景/文字缺少主题变量或暗色配对',
    pattern: /\b(?:bg-white|bg-slate-50|bg-gray-50|text-slate-900|text-gray-900)\b/,
    fix: '改用 var(--cx-*) 语义 Token，确保无缝支持亮/暗/OLED 与热插拔主题',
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
    fix: '采用非阻塞内联确认或即时生效 + 顶部 HUD 撤销条',
  },
  {
    code: 'CX08',
    severity: 'P1',
    title: '违反 Apple 两层材质铁律：内容层容器禁止套用 backdrop-blur',
    pattern: /<(?:article|li|tr|main|pre|code|table)\b[^>]*\bbackdrop-blur/,
    fix: '玻璃材质仅限功能浮层（导航栏、弹窗、术语卡、HUD），内容层保持 100% 纯净不透明',
  },
  {
    code: 'CX09',
    severity: 'P1',
    title: '禁止硬编码固定屏幕宽度 (w-[390px] 等)',
    pattern: /\bw-\[(?:375|390|393|414|430)px\]|window\.screen\.width\s*===/,
    fix: '改用弹性布局与容器自适应，保证 320px–2560px 全屏宽不坍塌',
  },
  {
    code: 'CX10',
    severity: 'P2',
    title: '避免全大写超宽字距营销微标签与公关废话 / ✨',
    pattern: /(?:\buppercase\b[^\n"]*\btracking-widest\b|赋能下一代|无缝赋能|颠覆性体验|✨)/,
    fix: '使用通俗、克制、直接明了的现代产品语言',
  },
  {
    code: 'CX13',
    severity: 'P1',
    title: '禁止直接裸用原生 <select>（Windows/Linux 弹出直角黑框极显廉价）',
    pattern: /<select\b/,
    fix: '改用自定义微玻璃 Popover/Listbox 组件（如 CraftSelect，带弹簧涌现、选中对勾与键盘上下键）',
  },
];

function collectFiles(entry) {
  if (!fs.existsSync(entry)) return [];
  const stat = fs.statSync(entry);
  if (stat.isFile()) return SCAN_EXT.test(entry) ? [entry] : [];
  const out = [];
  for (const item of fs.readdirSync(entry, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(item.name)) continue;
    const full = path.join(entry, item.name);
    if (item.isDirectory()) out.push(...collectFiles(full));
    else if (SCAN_EXT.test(item.name)) out.push(full);
  }
  return out;
}

function scanFile(filePath) {
  const text = fs.readFileSync(filePath, 'utf8');
  if (text.includes('codex-audit-ignore-file')) return [];
  const lines = text.split(/\r?\n/);
  const findings = [];

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) return;
    for (const rule of LINE_RULES) {
      if (rule.skipWhen && rule.skipWhen(rawLine)) continue;
      const match = rule.pattern.exec(rawLine);
      if (match) {
        findings.push({
          file: path.relative(process.cwd(), filePath),
          line: idx + 1,
          column: match.index + 1,
          code: rule.code,
          severity: rule.severity,
          title: rule.title,
          fix: rule.fix,
        });
      }
    }
  });

  if (filePath.endsWith('.css')) {
    if (/(?:animation|transition)\s*:/.test(text) && !/prefers-reduced-motion/.test(text)) {
      findings.push({
        file: path.relative(process.cwd(), filePath),
        line: 1,
        column: 1,
        code: 'CX11',
        severity: 'P1',
        title: 'CSS 缺少 prefers-reduced-motion 无障碍降级',
        fix: '补全 @media (prefers-reduced-motion: reduce) 动画降级规则',
      });
    }
    if (/backdrop-filter\s*:/.test(text) && !/prefers-reduced-transparency/.test(text)) {
      findings.push({
        file: path.relative(process.cwd(), filePath),
        line: 1,
        column: 1,
        code: 'CX12',
        severity: 'P1',
        title: '使用 backdrop-filter 缺少 prefers-reduced-transparency 无障碍降级',
        fix: '补全 @media (prefers-reduced-transparency: reduce) 不透明实色回退',
      });
    }
  }

  return findings;
}

const files = collectFiles(targetPath);
const findings = files.flatMap(scanFile);
const counts = { P0: 0, P1: 0, P2: 0 };
for (const f of findings) counts[f.severity] += 1;
const failed = counts.P0 > 0 || (strict && counts.P1 > 0);

if (asJson) {
  console.log(JSON.stringify({ scannedFiles: files.length, counts, passed: !failed, findings }, null, 2));
} else {
  console.log(
    `Cupertino Craft UI Audit (v5.1): ${files.length} files scanned · P0=${counts.P0} P1=${counts.P1} P2=${counts.P2} · ${failed ? 'FAIL' : 'PASS'}`
  );
  for (const f of findings) {
    console.log(`  [${f.severity} ${f.code}] ${f.file}:${f.line}:${f.column} — ${f.title}`);
    console.log(`    fix: ${f.fix}`);
  }
}

process.exit(failed ? 1 : 0);
