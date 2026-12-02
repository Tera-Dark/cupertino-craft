# 07. Liquid Glass（液态玻璃）与双层架构规范

Liquid Glass 是 Apple 在 2025+ HIG 中确立的新一代动态半透明材质。绝大多数 AI 看到“毛玻璃 / 液态玻璃”就会把整个页面的卡片、列表和背景全糊上一层半透明模糊——这是最严重的层次灾难。

---

## 一、不可逾越的双层模型（The Two Layers）

Apple 将界面严格划分为且**仅划分为两层**：

```text
┌──────────────────────────────────────────────────────────┐
│  Functional Layer（浮动功能层） ← 唯一允许使用 Liquid Glass  │
│  顶栏 · 底部标签栏 · 侧栏 · 悬浮工具条 · Popover · Sheet   │
├──────────────────────────────────────────────────────────┤
│  Content Layer（内容层）        ← 严禁使用 Liquid Glass    │
│  文本 · 列表 · 卡片 · 媒体画布 · 表单（使用实色或标准材质） │
└──────────────────────────────────────────────────────────┘
```

- **内容层绝对禁止使用 Liquid Glass**：把玻璃铺在列表项、内容卡片或页面底图上会瞬间摧毁视觉层级，让文字难以扫读。唯一例外是内容层中处于**瞬时交互态**的微型控件（如按住拖动中的 Slider 滑块或 Toggle 拨片）。
- **让内容延伸到功能层下方**：顶栏、侧栏、底部栏下方不要垫一层实色背景条去隔断内容；让列表、图片或画布自然滚动穿透功能层底部，玻璃才有色彩与光线可折射。
- **禁止玻璃套玻璃（No Stacked Glass）**：不要在一个毛玻璃弹窗里再放一层毛玻璃卡片，这会彻底模糊空间前后关系。

---

## 二、Regular 与 Clear 两档变体选择

| 变体 Variant | 光学特性 | 适用场景 | Web 工程参考起始值 |
| :--- | :--- | :--- | :--- |
| **Regular（标准液态玻璃）** | 较强模糊 + 自动亮度平衡 + 滚动边缘柔化 | 绝大多数功能浮层：侧栏、顶栏、Popover、弹窗、任何含较多文字的浮层 | `blur(24px–32px) saturate(160%)` · 浅色白底 `68%–80%` / 深色暗底 `66%–78%` |
| **Clear（清透液态玻璃）** | 高度通透，最大程度保留底层画面细节 | **仅限**悬浮在高清照片、视频或视觉丰富的媒体画布之上的控制条 | `blur(10px–16px) saturate(140%)` · 背景 `22%–38%`（亮图需配 35% 暗遮罩） |

> **亮底媒体保护规则（35% Dimming Layer）**：当 `Clear` 变体浮在**明亮**的照片或视频上方时，必须叠加一层约 `rgba(0, 0, 0, 0.35)` 的柔和暗遮罩（Dimming Layer），否则白色图标与文字将无法通过可读性检验；暗调媒体则无需额外压暗。

---

## 三、玻璃上的色彩预算（Color on Glass）

1. **玻璃本身没有固有色**：它忠实映衬下方滚动内容的色调。玻璃上的图标与文字默认保持**单色（Monochrome）**——下方内容亮则文字深，下方内容暗则文字浅。
2. **主操作着色，其余克制**：整屏只允许 **1 个（至多 2 个）** 核心主操作使用着色强调（Prominent Tinted Glass，如“完成 / 保存”），且着色在**按钮背景**而非五颜六色的图标上；绝不允许一排工具栏按钮全部涂满彩色。
3. **品牌色让位给内容层**：不要把工具栏或标签栏染成刺眼的品牌大色块；让品牌色活在内容层与主视觉中，滚动经过玻璃下方时自然透出微光。
4. **静止首屏可读性校验**：不仅要看滚动时的效果，更要检查**初始静止滚动位置（Resting State）**下，玻璃上的文字与图标是否清晰锐利。

---

## 四、7 条 Liquid Glass 审查清单

每次使用或评审毛玻璃 / 液态玻璃界面，逐条打勾：
1. **分层纪律**：玻璃是否仅出现在浮动导航与控件层，内容卡片/列表是否保持干净不透明？
2. **数量克制**：自定义玻璃表面是否收敛在最关键的少数功能区？是否存在玻璃叠玻璃？
3. **变体匹配**：文字密集区域是否选用 `Regular`？`Clear` 是否只用在富媒体上方且亮图配了约 35% 暗遮罩？
4. **色彩预算**：单屏着色主按钮是否 ≤ 1~2 个？彩色内容上方的工具栏图标是否保持单色？
5. **滚动边缘融合（Scroll Edge Effect）**：内容滚动接近顶栏/底栏时是否有柔和渐隐过渡，而不是在栏下方硬涂一条死板实色横条？
6. **无障碍三态降级**：
   - `prefers-reduced-transparency: reduce` → 立即回退为**不透明实色表面 + 1px 清晰边框**
   - `prefers-contrast: more` → 加深填充不透明度与边界对比度
   - `prefers-reduced-motion: reduce` → 关闭形变与折射动画
7. **热区不被压缩**：玻璃胶囊或悬浮按钮的点击热区是否仍满足移动端 `44×44pt` / 桌面 `28–32px`？

---

## 五、跨技术栈工程实现对照

- **Web / React / Tailwind**：
  使用 `backdrop-filter: saturate(160%) blur(24px)`（附 `-webkit-` 前缀）+ 半透明背景 + `1px` 半透明内高光边；在全局 CSS 中用 `@media (prefers-reduced-transparency: reduce)` 强制覆盖为 `backdrop-filter: none; background: var(--surface-elevated);`。**性能提示**：`backdrop-filter` 叠加在高频动画上方开销昂贵，控制玻璃区域少而精。
- **SwiftUI / UIKit / AppKit**：
  优先使用系统标准导航栏/标签栏/Sheet（自动获得原生材质）；仅对自定义关键控件使用 SwiftUI `glassEffect(_:in:)`（`Glass.regular` / `.clear`）配合 `GlassEffectContainer` 编组，UIKit 使用 `UIGlassEffect`，AppKit 使用 `NSGlassEffectView`，并分支处理 `accessibilityReduceTransparency`。
- **Tauri / Electron**：
  **优先使用系统原生窗口材质而非 WebView 内 CSS 模拟**（Electron 的 macOS `vibrancy` / Windows `backgroundMaterial`；Tauri 的 `window-vibrancy` crate）。注意 WebKit WebView 在 macOS/Linux 上不支持 CSS `prefers-reduced-transparency`，需从原生层读取 `NSWorkspace.accessibilityDisplayShouldReduceTransparency` 注入页面。
- **Flutter / React Native**：
  Flutter 用 `ClipRRect` + `BackdropFilter` 叠半透明 `DecoratedBox`，监听 `MediaQuery.highContrast` 回退实色；React Native 用 `expo-blur` / `BlurView` 并读取 `AccessibilityInfo.isReduceTransparencyEnabled()`。Android 端不建议强行仿照 iOS 玻璃，改用轻透明或实色表面更稳定。
