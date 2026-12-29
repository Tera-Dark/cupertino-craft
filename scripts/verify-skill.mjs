#!/usr/bin/env node
/**
 * Cupertino Craft v5.1 (Universal Codex × Apple Fusion) — Repo Skill Integrity Gate
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');
const skillRoot = path.join(repoRoot, 'cupertino-craft');

const errors = [];
const warnings = [];

function checkExists(relPath) {
  const full = path.join(skillRoot, relPath);
  if (!fs.existsSync(full)) {
    errors.push(`Missing referenced skill asset: cupertino-craft/${relPath}`);
  }
}

const skillMdPath = path.join(skillRoot, 'SKILL.md');
if (!fs.existsSync(skillMdPath)) {
  errors.push('Missing cupertino-craft/SKILL.md');
} else {
  const skillMd = fs.readFileSync(skillMdPath, 'utf8');
  const lines = skillMd.split(/\r?\n/).length;
  if (lines > 200) {
    warnings.push(`SKILL.md is ${lines} lines (recommended <= 200 lines)`);
  }

  const fmMatch = /^---\r?\n([\s\S]*?)\r?\n---/.exec(skillMd);
  if (!fmMatch) {
    errors.push('SKILL.md is missing valid YAML frontmatter');
  } else {
    const fm = fmMatch[1];
    const nameMatch = /^name:\s*([a-z0-9-]+)\s*$/m.exec(fm);
    if (!nameMatch || nameMatch[1] !== 'cupertino-craft') {
      errors.push('SKILL.md frontmatter `name:` must match directory `cupertino-craft`');
    }
  }

  const refRegex = /`((?:reference|commands|templates|scripts)\/[a-zA-Z0-9._-]+)`/g;
  const seen = new Set();
  let m;
  while ((m = refRegex.exec(skillMd)) !== null) {
    if (!seen.has(m[1])) {
      seen.add(m[1]);
      checkExists(m[1]);
    }
  }
}

for (const required of [
  'AGENTS.md',
  'GEMINI.md',
  '.cursorrules',
  'scripts/audit-ui.mjs',
  'scripts/contrast.mjs',
  'templates/tokens.css',
  'templates/motion.css',
  'templates/typography.css',
  'templates/controls.css',
  'templates/codex-theme-v1.json',
  'templates/polish-pack.template.json',
  'reference/08-motion-typography-and-robustness.md',
  'ALL-IN-ONE-PROMPT.md',
]) {
  checkExists(required);
}

if (warnings.length) {
  for (const w of warnings) console.warn(`[WARN] ${w}`);
}

if (errors.length) {
  for (const e of errors) console.error(`[FAIL] ${e}`);
  process.exit(1);
}

console.log('✓ Cupertino Craft v5.1 (Universal Codex × Apple Fusion) skill verification passed.');
