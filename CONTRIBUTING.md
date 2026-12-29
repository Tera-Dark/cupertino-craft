# 贡献指南 · Contributing

欢迎一起完善 **Cupertino Craft v5.1（Universal Codex × Apple Fusion）** 通用前端设计基底 Skill 与公开产品介绍官网。

## 1. 架构底线
- **两层材质铁律**：正文、表格、代码与 Diff 等内容层 100% 不透明；仅置顶导航栏、弹层、术语解析卡与顶部 HUD 允许 `.cx-chrome-glass`，且必须保留 `prefers-reduced-transparency` 降级。
- **3 层人眼物理动效**：微触感 160ms / 浮层涌现 240ms / 阅读揭示 380ms，只动 `transform / opacity`，严禁 `transition-all` 与 `>= 600ms` 拖沓动画，强制保留 `prefers-reduced-motion` 降级。
- **原生与小众控件全接管**：严禁裸用原生 `<select>`（`CX13` 门禁拦截），下拉菜单须采用自定义微玻璃 Listbox（参考 `CraftSelect`），并保持滚动条、自动填充与表单微控件符合 `templates/controls.css`。
- **零侵入热插拔皮肤**：新增 Polish Pack 请基于 `cupertino-craft/templates/polish-pack.template.json`，全部亮/暗/OLED 语义色对须通过 `npm run contrast:check`（主文 ≥ 7.0:1，次文与信号色 ≥ 4.5:1）。
- **单点真相原则**：`cupertino-craft/` 目录下的导出文件不要手动修改；请修改 `src/data/skillFiles.ts` 后通过命令重新生成。

## 2. 提交前一键门禁
修改 `src/data/skillFiles.ts` 或 `src/` 后，提交前必须运行并确保全绿通过：

```bash
npm run check
```
