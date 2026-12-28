# AGENTS.md — Cupertino Craft v5.1 (Universal Codex × Apple Fusion)

在新项目或已有仓库中执行 UI 搭建与评审时，遵守：

1. 先读 `SKILL.md` 锁定项目场景（工作台 / 官网 / 看板 / 阅读表单），按需加载 1–3 份 `reference/*.md`。
2. 直接复用 `templates/tokens.css`、`templates/motion.css`、`templates/typography.css` 三件套地基，全量消费 `var(--cx-*)`。
3. 严守两层材质铁律（内容层 100% 不透明，仅浮层用 `.cx-chrome-glass`）与 3 层人眼物理动效（160/240/380ms + 降级）。
4. 交付前必须通过双门禁：
   ```bash
   node scripts/contrast.mjs templates/tokens.css
   node scripts/audit-ui.mjs src --strict
   ```
