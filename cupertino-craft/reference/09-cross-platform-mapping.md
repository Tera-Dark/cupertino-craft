# 09. 跨平台术语词表与多端工程映射

Cupertino Craft 的核心原则适用于所有端。面对不同技术栈的开发者时，**翻译为对方框架的原生词汇，但绝不稀释设计原则本身**。

---

## 一、核心概念跨端词表

| Apple HIG 概念 | Web (React / Tailwind) | SwiftUI / UIKit / AppKit | Tauri / Electron (桌面) | Flutter / React Native (移动) |
| :--- | :--- | :--- | :--- | :--- |
| **语义颜色（Semantic Colors）** | CSS Variables (`--surface-*`, `--label-*`) | `Color(.label)`, `UIColor.secondarySystemBackground` | CSS 变量 + 原生主题同步 | `ThemeData.colorScheme`, Design Tokens |
| **光学字体栈（SF Pro / New York）** | `-apple-system, "SF Pro Display/Text", "PingFang SC"` | `.font(.headline)`, Dynamic Type Text Styles | 系统 UI 字体栈 | 平台原生字体 / `TextTheme` |
| **动态字号缩放（Dynamic Type）** | `rem` 排版 + 响应浏览器缩放/系统字号 | 自动支持 `@ScaledMetric` / Dynamic Type | 缩放比例 + 字体设置 | `MediaQuery.textScaler`, `allowFontScaling` |
| **统一图标体系（SF Symbols）** | Lucide / Heroicons（统一 `strokeWidth={1.75}`） | `Image(systemName:)`（随字重自适应） | 统一线性图标库 | Material Symbols / Lucide / SF Symbols 桥接 |
| **底部标签栏（Tab Bar）** | 移动端固定底栏（≤5 项，仅导航） | `TabView`, `UITabBarController` | 桌面改用侧栏或顶栏 | `NavigationBar` / `BottomNavigationBar` / Tab Navigator |
| **分栏与侧栏（Split View / Sidebar）** | `240–260px` 侧栏 + `flex-1 min-w-0` 主区 | `NavigationSplitView`, `UISplitViewController` | 原生 Vibrancy 侧栏 + 主区 | `NavigationRail` + Detail / 自适应分栏 |
| **工具栏（Toolbar）** | 52–56px 吸顶 3 区栏 / 视图局部操作栏 | `.toolbar`, `UIToolbar`, `NSToolbar` | 统一标题工具栏 + 原生菜单栏 | `AppBar` / Header Toolbar |
| **弹窗与浮层（Sheet / Popover）** | Dialog / Drawer / Popover（带 `Esc` 关闭） | `.sheet`, `.popover`, `UISheetPresentationController` | Modal Panel / Popover | `showModalBottomSheet` / Modal Sheet |
| **液态玻璃（Liquid Glass / Vibrancy）** | `backdrop-filter: saturate(160%) blur(24px)` | `glassEffect(_:in:)`, `UIGlassEffect`, `NSGlassEffectView` | **优先原生** `window-vibrancy` / Electron `vibrancy` | `BackdropFilter` / `expo-blur` `BlurView` |
| **自适应尺寸类（Size Classes）** | CSS Media Queries + `@container` 容器查询 | `horizontalSizeClass`, `traitCollection` | 窗口流式布局 + 最小宽高约束 | `LayoutBuilder`, `MediaQuery.sizeOf`, `useWindowDimensions` |
| **安全区域（Safe Area）** | `env(safe-area-inset-*)` | 自动 Safe Area Insets | 标题栏/交通灯按钮留空区 | `SafeArea`, `useSafeAreaInsets` |
| **读屏无障碍（VoiceOver）** | 语义 HTML + ARIA (`aria-label`, `role`, `aria-live`) | `.accessibilityLabel`, `.accessibilityHint` | ARIA + 原生无障碍树 | `Semantics` / `accessibilityLabel` |

---

## 二、各平台必查惯例

### 1. Web 应用（React / Vue / Tailwind）
- **平台边界意识**：Web 应用遵循 Apple 的**基础原则与视觉/交互/排版/无障碍规范**，但不要生搬硬套伪造的 macOS 红黄绿红绿灯窗口按钮或假状态栏。
- **键盘与焦点**：所有可点击元素使用原生 `<button>` / `<a>`，提供清晰 `:focus-visible` 焦点环，弹窗支持 `Esc` 关闭与焦点锁定。
- **降级完备**：CSS 同时配置 `prefers-color-scheme`、`prefers-reduced-motion`、`prefers-reduced-transparency`、`prefers-contrast: more`。

### 2. 桌面跨端应用（Tauri / Electron）
- **像原生软件，不像套壳网页**：提供完整的原生菜单栏（覆盖工具栏所有高频命令）、标准系统快捷键（`⌘,` 打开设置、`⌘W` 关闭窗口、`⌘Z` 撤销）、右键上下文菜单与清晰指针悬停反馈。
- **优先原生材质与窗口外观**：macOS 优先使用 Electron `vibrancy` 或 Tauri `window-vibrancy`（自动响应系统降低透明度），仅在 WebView 内部局部浮层使用 CSS `backdrop-filter` 并桥接原生降透明度设置。
- **窗口弹性**：支持自由缩放与多窗口，核心信息绝不隐藏在容易被截断的极窄底栏中。

### 3. 移动跨端应用（Flutter / React Native）
- **布局跟随窗口而非机型**：用 `LayoutBuilder` / `MediaQuery.sizeOf` / `useWindowDimensions` 响应大屏、分屏与折叠屏（如 iPhone Duo 双屏与折痕安全区），绝不硬编码 `390px` 屏幕宽。
- **双平台一致性决策**：一套代码同时发 iOS 与 Android 时，需对标签栏、Sheet 弹窗、返回手势、毛玻璃（Android 宜采用实色或轻透明而非强仿玻璃）明确说明“遵循各自平台惯例”还是“统一品牌方案”。
- **触控与键盘**：保证 `44pt`（Android `48dp`）触控热区、完善键盘避让（Keyboard Avoidance）、响应系统字体缩放与 `AccessibilityInfo` 无障碍开关。
