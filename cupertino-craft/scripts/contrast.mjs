#!/usr/bin/env node
/**
 * Cupertino Craft v5.1 — Zero-Dependency WCAG 2.1 Contrast Gate
 * Numbers, not adjectives: parses --cx-* tokens across light / dark / oled
 * themes and verifies every semantic foreground/background pair.
 *
 * Usage:
 *   node scripts/contrast.mjs [path/to/tokens.css] [--json]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const fileArg = args.find((a) => !a.startsWith('-'));
const cssPath = fileArg ? path.resolve(process.cwd(), fileArg) : path.resolve(__dirname, '../templates/tokens.css');

if (!fs.existsSync(cssPath)) {
  console.error(`Contrast Gate FAIL: file not found -> ${cssPath}`);
  process.exit(1);
}

const css = fs.readFileSync(cssPath, 'utf8');

function extractBlockVars(source, selectorRegex) {
  const vars = {};
  let m;
  while ((m = selectorRegex.exec(source)) !== null) {
    const body = m[1];
    const varRe = /(--cx-[a-z0-9-]+)\s*:\s*([^;]+);/gi;
    let vm;
    while ((vm = varRe.exec(body)) !== null) {
      vars[vm[1].trim()] = vm[2].trim();
    }
  }
  return vars;
}

function parseHex(hex) {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(clean)) return null;
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function luminance([r, g, b]) {
  const toLin = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

function contrastRatio(fgHex, bgHex) {
  const fg = parseHex(fgHex);
  const bg = parseHex(bgHex);
  if (!fg || !bg) return null;
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const lightVars = extractBlockVars(css, /(?::root|\[data-cx-theme="light"\])[^{]*\{([\s\S]*?)\}/g);
const darkBase = extractBlockVars(css, /\[data-cx-theme="dark"\][^{]*\{([\s\S]*?)\}/g);
const oledBase = extractBlockVars(css, /\[data-cx-theme="oled"\][^{]*\{([\s\S]*?)\}/g);

const themes = {
  light: lightVars,
  dark: { ...lightVars, ...darkBase },
  oled: { ...lightVars, ...darkBase, ...oledBase },
};

const PAIRS = [
  { label: 'Primary text on canvas', fg: '--cx-fg', bg: '--cx-canvas', min: 7.0 },
  { label: 'Primary text on sidebar', fg: '--cx-fg', bg: '--cx-sidebar', min: 7.0 },
  { label: 'Secondary text on canvas', fg: '--cx-muted', bg: '--cx-canvas', min: 4.5 },
  { label: 'Secondary text on sidebar', fg: '--cx-muted', bg: '--cx-sidebar', min: 4.5 },
  { label: 'Subtle label on canvas', fg: '--cx-subtle', bg: '--cx-canvas', min: 4.5 },
  { label: 'Subtle label on sidebar', fg: '--cx-subtle', bg: '--cx-sidebar', min: 4.5 },
  { label: 'Action button text', fg: '--cx-action-fg', bg: '--cx-action-bg', min: 7.0 },
  { label: 'Accent link on canvas', fg: '--cx-accent', bg: '--cx-canvas', min: 4.5 },
  { label: 'Permission warn on surface', fg: '--cx-warn', bg: '--cx-surface', min: 4.5 },
  { label: 'Diff add fg on canvas', fg: '--cx-diff-add-fg', bg: '--cx-canvas', min: 4.5 },
  { label: 'Diff del fg on canvas', fg: '--cx-diff-del-fg', bg: '--cx-canvas', min: 4.5 },
];

const results = [];
let failures = 0;

for (const [themeName, vars] of Object.entries(themes)) {
  for (const pair of PAIRS) {
    const fgVal = vars[pair.fg];
    const bgVal = vars[pair.bg];
    const ratio = fgVal && bgVal ? contrastRatio(fgVal, bgVal) : null;
    const passed = ratio !== null && ratio >= pair.min;
    if (!passed) failures += 1;
    results.push({
      theme: themeName,
      label: pair.label,
      fg: `${pair.fg} (${fgVal ?? 'missing'})`,
      bg: `${pair.bg} (${bgVal ?? 'missing'})`,
      ratio: ratio ? Number(ratio.toFixed(2)) : null,
      min: pair.min,
      passed,
    });
  }
}

if (asJson) {
  console.log(JSON.stringify({ file: path.relative(process.cwd(), cssPath), total: results.length, failures, passed: failures === 0, results }, null, 2));
} else {
  console.log(`Cupertino Craft WCAG Contrast Gate: ${results.length} pairs checked across light/dark/oled · failures=${failures} · ${failures === 0 ? 'PASS' : 'FAIL'}`);
  for (const r of results) {
    const status = r.passed ? 'PASS' : 'FAIL';
    console.log(`  [${status}] ${r.theme.padEnd(5)} | ${r.label.padEnd(28)} | ${r.ratio ?? 'N/A'}:1 (min ${r.min}:1) | ${r.fg} on ${r.bg}`);
  }
}

process.exit(failures === 0 ? 0 : 1);
