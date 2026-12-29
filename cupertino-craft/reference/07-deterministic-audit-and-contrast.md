# 07 · 确定性审计（CX01–CX12）与 WCAG 对比度门禁

```bash
node scripts/contrast.mjs templates/tokens.css
node scripts/audit-ui.mjs src --strict
```

| 编号 | 级别 | 拦截项 | 正确做法 |
| :--- | :--- | :--- | :--- |
| **CX01** | P0 | 装饰性霓虹渐变与荧光阴影 | 回归中性画布，仅留单一焦点与语义信号色 |
| **CX02** | P0 | 左侧装饰粗彩条（`border-l-2/4/8`） | 用 `1px` 发丝线或柔和圆角背景高亮 |
| **CX03** | P0 | 静态装饰闪烁点 | 仅用于真实运行态或加载骨架屏 |
| **CX04** | P0 | 硬编码浅色类名缺主题变量 | 全量使用 `var(--cx-*)` 语义变量 |
| **CX05** | P1 | 粗边框与重阴影叠加 | 1px 边线 + 空气感微阴影 |
| **CX06** | P1 | `transition-all` 或 `>= 600ms` 拖沓动画 | 使用 `templates/motion.css` 3 层人眼物理曲线（160–380ms） |
| **CX07** | P1 | 阻塞式 `window.alert / confirm` | 即时生效 + 顶部 HUD 撤销条 |
| **CX08** | P1 | 内容层容器滥用 `backdrop-blur` | 玻璃仅限功能浮层，内容层 100% 不透明 |
| **CX09** | P1 | 硬编码固定屏幕宽度 | 弹性布局适配 320px–2560px |
| **CX10** | P2 | 超宽全大写标签与公关废话 / `✨` | 通俗、克制、直白的现代产品语言 |
| **CX11** | P1 | CSS 含动画缺 `prefers-reduced-motion` | 补全减动效媒体查询 |
| **CX12** | P1 | CSS 用 `backdrop-filter` 缺 `prefers-reduced-transparency` | 补全不透明实色回退 |
| **CX13** | P1 | 直接裸用原生 `<select>` 导致廉价直角黑框菜单 | 改用自定义 `.cx-chrome-glass` Listbox 组件（支持防溢边与上下键） |
