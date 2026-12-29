# 08 · 人眼适配物理动效、中英舒适排版与 UI 鲁棒性铁律

本手册确保用本 Skill 搭建的任何项目，不仅第一眼惊艳，而且**长期使用不累眼、极端边界不崩坏**。

---

## 1. 为什么这套动效更符合人眼习惯？

人眼对线性匀速移动（`linear`）非常敏感，会觉得“机械、生硬、突兀”；而自然界物体的运动总是**迅速起势、柔和减速落定**。我们统一采用 3 层纯 GPU 合成动效（直接复用 `templates/motion.css`）：

| 层级 | 时长与曲线 | 适用场景 | 体感目标 |
| :--- | :--- | :--- | :--- |
| **微触感（Micro）** | `160ms` · `cubic-bezier(0.22, 1, 0.36, 1)` | 按钮轻按 `scale(0.975)`、分段控件弹性滑块、轻悬停 | 像真实物理按键一样跟手、干脆 |
| **浮层涌现（Overlay）** | `240ms` · `cubic-bezier(0.16, 1, 0.3, 1)` | 术语解析弹窗、设置面板、顶部 HUD 提示 | 轻盈浮出、收起略快、绝不挡路 |
| **阅读揭示（Reveal）** | `380ms` · `cubic-bezier(0.16, 1, 0.3, 1)` | Tab 切换、区块滚动渐入（仅 `10–12px` 微位移且只触发一次） | 顺滑引导视线、绝不眩晕抢戏 |

---

## 2. 现代中英混排舒适规范（直接复用 `templates/typography.css`）

- **6 级语义字阶**：Display（`clamp(2.125rem, 4.5vw, 3.25rem)`）→ Title → Section → **Body（`15.5px / 1.72` 行高，中文不挤、英文不散）** → Caption（`13px`）→ Mono 数据（`tabular-nums`）。
- **标题平衡断行**：标题启用 `text-wrap: balance`，杜绝最后一行只掉出一个孤零零的汉字。
- **最佳阅读行宽**：长段文字容器限制 `max-width: 66ch`（约 32–38 个汉字），避免视线从右扫回左时跳行疲劳。
- **舒适点击热区**：桌面端可点击按钮高度 ≥ `36px`（紧凑工具条 ≥ `28px`），移动端 ≥ `44px`。

---

## 3. 通用项目 UI 鲁棒性 6 大防线

用本 Skill 创建新项目基底时，必须同步考虑以下真实边界状态：
1. **加载态（Loading）**：用柔和骨架屏占位，不让页面高度剧烈跳动（零 CLS）。
2. **空状态（Empty）**：高留白居中图标 + 一句直白引导 + 一个明确主操作按钮。
3. **错误与撤销（Error / Undo）**：明确说清原因与恢复路径，破坏性操作一律用顶部 HUD 撤销条。
4. **超长文本防撑爆**：Flex/Grid 子项一律加 `min-w-0`，单行标题加 `truncate`，按钮文字加 `whitespace-nowrap` 防意外折成两行。
5. **弹层防溢边**：悬浮菜单与术语解析弹窗动态检测视口边界，绝不被屏幕边缘裁切。
6. **四重系统适配**：同时经受住浅色、深色/OLED、`prefers-reduced-motion` 与 `prefers-reduced-transparency` 四重切换考验。

---

## 4. 原生与小众浏览器控件全方位样式覆盖（拒绝一秒破功）

很多页面主布局很高级，却在点开一个下拉菜单、拖一下滚动条、或浏览器自动填充表单时瞬间显得廉价。起新项目必须直接引入 `templates/controls.css` 并遵守以下 9 项全覆盖清单：

1. **下拉菜单（禁裸 `<select>`，`CX13` 强制拦截）**：Windows / Linux 浏览器原生 `<select>` 弹层永远是丑陋直角黑框。必须改用自定义 `.cx-chrome-glass` 浮层 Listbox（带 `createPortal` 防裁切、自动向上/向下翻转、选项副标题、选中对勾与 `ArrowUp / ArrowDown / Enter / Escape` 键盘导航）。
2. **全局与局部滚动条**：统一隐藏 Windows 上下三角按钮，设为 7px 极细圆角半透明胶囊，随浅色/深色/OLED 自动换色。
3. **`color-scheme` 系统底色同步**：亮色声明 `color-scheme: light`、暗色/OLED 声明 `color-scheme: dark`，杜绝暗夜模式下系统原生滚动槽和日期控件泛白。
4. **文本选中与输入框光标**：用 `::selection` 柔蓝半透明底替代刺眼默认蓝，`caret-color` 统一跟随 `--cx-accent`。
5. **浏览器自动填充去脏底**：覆盖 `:-webkit-autofill` 消除 Chrome/Edge 自动填充账号密码时的土黄/脏蓝底色。
6. **数字与搜索输入框清理**：隐藏 `input[type="number"]` 过时的上下微调小箭头与 `input[type="search"]` 丑陋蓝叉。
7. **开关 / 勾选 / 单选 / 滑块全精雕**：使用 `.cx-switch`（弹性拨动）、`.cx-checkbox`（圆角勾选回弹）、`.cx-radio`（同心圆）、`.cx-range`（细轨带阴影圆钮）替代系统丑表单。
8. **焦点环与移动端防蓝闪**：全局 `-webkit-tap-highlight-color: transparent` 消除触屏蓝闪；仅在键盘 `:focus-visible` 时呈现 `2px` 偏移精致焦点环。
9. **原生 `<details>`、`<dialog>::backdrop` 与中文 IME 防误发**：消除 `<summary>` 丑三角、柔和暗幕遮罩，并在回车提交时务必检查 `!e.nativeEvent.isComposing` 防止中文拼音选词误发。
