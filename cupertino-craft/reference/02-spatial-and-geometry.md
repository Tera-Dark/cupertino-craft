# 02. 空间节奏与几何数学规范

苹果界面的"高级感"有 60% 来自肉眼不易察觉、但潜意识能立刻感知的**几何秩序**：同心圆角、精确的 4pt 间距比例、以及克制的容器层级。

---

## 一、同心圆角公式（Concentric Corner Radius）

AI 生成的界面最常见的廉价破绽，是把外层卡片和内部按钮/图片都设为同样的 `rounded-2xl`（16px），导致四角出现不均匀的"月牙形"挤压。

**强制公式**：
```
r_inner = max(0, r_outer - padding)
```

### 常用同心圆角速查表

| 外层容器类型 | 外圆角 `r_outer` | 内边距 `padding` | 内层元素圆角 `r_inner` |
| :--- | :--- | :--- | :--- |
| 分段控制器（Segmented Control） | `10px` | `2px` | `8px` |
| 紧凑工具卡片 / 下拉菜单 | `14px` | `6px` | `8px` |
| 标准内容卡片 / Bento 格 | `20px` | `8px` (图贴边) | `12px` |
| 弹窗 Sheet / 模态框 | `24px` | `12px` | `12px` |
| 大型 Hero 展示框 | `28px` | `16px` | `12px` |

> **特殊情况**：当 `padding >= r_outer`（例如卡片内边距为 `24px`、外圆角为 `20px`）时，内部小按钮不再受外圆角牵引，回归组件标准圆角（`8px–10px` 或胶囊 `9999px`）。

---

## 二、4pt / 8pt 空间节奏表

严禁随意写 `13px`、`19px`、`27px` 等非网格间距。遵循 4pt 基准网格：

- **微间距（元素内部关联）**：`4px`（图标与标签）、`6px`（标题与副标）、`8px`（紧凑控件组内距）
- **组件内边距（Padding）**：
  - 按钮垂直/水平比例严格接近 `1 : 2`（例如 `py-2 px-4` = `8px 16px`，大号主按钮 `py-3 px-6` = `12px 24px`）
  - 列表项内边距：`12px 16px`（高度自然落在 `44px` 以上）
  - 标准卡片内边距：`20px` 或 `24px`
- **容器法则（Outer ≥ Inner）**：外层容器的 `padding` 必须 **大于或等于** 其内部相邻子元素的 `gap`。例如子元素 `gap: 16px`，则容器 `padding` 至少为 `20px` 或 `24px`。
- **章节留白（Section Rhythm）**：
  - Utility 工具页区块间距：`24px–32px`
  - Showcase 展示页章节间距：`80px–120px`

---

## 三、用 Grouped Inset List 终结"卡片套卡片"

**绝对禁止**：在一个带圆角边框的大卡片里，再塞入 4 个带圆角边框的小卡片。

### ❌ 典型的 AI Slop（多层嵌套边框）
```tsx
<div className="rounded-2xl border border-slate-200 p-6 bg-white shadow-md">
  <div className="space-y-3">
    <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">通知设置</div>
    <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">隐私与安全</div>
  </div>
</div>
```

### ✅ Apple Grouped Inset List（零嵌套，呼吸感极强）
```tsx
<section className="space-y-2">
  <h3 className="px-4 text-[13px] font-medium text-black/50 dark:text-white/50">
    通用偏好
  </h3>
  <div className="overflow-hidden rounded-[16px] bg-white dark:bg-[#1C1C1E] ring-1 ring-black/[0.06] dark:ring-white/[0.08]">
    <div className="flex items-center justify-between px-4 py-3.5">
      <span className="text-[15px] text-[#1D1D1F] dark:text-[#F5F5F7]">通知提醒</span>
      <span className="text-[14px] text-black/45 dark:text-white/45">已开启</span>
    </div>
    {/* 左侧缩进 16px 的 1px 发丝分隔线，经典 iOS/macOS 细节 */}
    <div className="ml-4 h-px bg-black/[0.08] dark:bg-white/[0.08]" />
    <div className="flex items-center justify-between px-4 py-3.5">
      <span className="text-[15px] text-[#1D1D1F] dark:text-[#F5F5F7]">隐私与安全</span>
      <span className="text-[14px] text-black/45 dark:text-white/45">标准保护</span>
    </div>
  </div>
</section>
```

---

## 四、Split View 与桌面布局比例

- **桌面基准视口**：`1440px`，内容主容器宽度 `1080px–1200px`（展示型）或全宽弹性分栏（工具型）。
- **macOS 经典分栏宽度**：
  - 左侧导航栏（Sidebar）：`240px–260px` 固定宽度（不可过宽挤压内容）
  - 中间主视图（Content）：`flex-1 min-w-0`
  - 右侧检查器（Inspector，按需）：`280px–320px`
- **双栏对齐纪律**：左右 2 列 Hero 或特性对比容器，必须使用 `items-stretch` 让视觉高度齐平，避免一高一低露出大片死白。
