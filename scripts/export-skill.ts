import fs from 'fs';
import path from 'path';
import { SKILL_FILES, buildCombinedSkillMarkdown } from '../src/data/skillFiles.ts';

const outRoot = path.resolve(process.cwd(), 'cupertino-craft');

fs.mkdirSync(outRoot, { recursive: true });

for (const file of SKILL_FILES) {
  const targetPath = path.join(outRoot, file.path);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, file.content.trimEnd() + '\n', 'utf8');
}

const combinedPath = path.join(outRoot, 'ALL-IN-ONE-PROMPT.md');
fs.writeFileSync(combinedPath, buildCombinedSkillMarkdown().trimEnd() + '\n', 'utf8');

console.log(
  `Exported ${SKILL_FILES.length + 1} files into ${path.relative(process.cwd(), outRoot)}/`
);
