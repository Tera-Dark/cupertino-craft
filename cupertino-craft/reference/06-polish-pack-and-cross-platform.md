# 06 · Layer 1 热插拔美化包与跨平台词汇映射

## 1. 4 套零侵入风格预设
1. `00-cupertino-codex`（默认）：柔灰衬纯白悬浮画布 + 空气微阴影；
2. `01-liquid-glass-chrome`：功能浮层增强 Apple 2026 轻光学磨砂与 `1px` 上沿高光；
3. `02-pure-codex-flat`：紧致圆角、零投影、1px 发丝硬切深色工程秩序；
4. `03-obsidian-oled`：纯黑 `#000000` 外框 + `#0B0B0D` 主画布，夜间零眩光。

## 2. 跨平台原生等价表

| 设计概念 | Web / Electron / Tauri | SwiftUI / macOS 26+ | Flutter | React Native |
| :--- | :--- | :--- | :--- | :--- |
| **悬浮实色画布** | `--cx-bg` + `rounded-[16px] --cx-canvas` | `NavigationSplitView` + inset 容器 | `Scaffold` 灰底 + 圆角实色卡片 | 分栏容器 + 圆角实色 `View` |
| **功能浮层微玻璃** | `.cx-chrome-glass` + 降级 | 原生 `.glassEffect()` | 浮层 `BackdropFilter` | `expo-blur` |
| **物理弹簧动效** | `templates/motion.css` 3 层曲线 | `.spring(response: 0.3, dampingFraction: 0.85)` | `SpringSimulation` / `Curves.easeOutCubic` | `Animated.spring` / Reanimated |
| **中英舒适排版** | `templates/typography.css` | Dynamic Type + `.monospacedDigit()` | `FontFeature.tabularFigures()` | `fontVariant: ['tabular-nums']` |
