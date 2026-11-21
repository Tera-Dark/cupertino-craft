# DESIGN.md — 项目设计系统速查手册

> 由 `/cupertino tokenize` 生成，作为项目级单点真相（Single Source of Truth）。

## 1. 语义表面与对比度
| Token | Light | Dark | 使用位置 |
| :--- | :--- | :--- | :--- |
| `--surface-canvas` | `#F5F5F7` | `#0B0B0D` | 页面底层背景 |
| `--surface-primary` | `#FFFFFF` | `#161618` | 主卡片与 Grouped Inset List |
| `--surface-elevated` | `#FFFFFF` | `#2C2C2E` | Sheet / Popover / 激活滑块 |
| `--separator-hairline` | `rgba(0,0,0,0.08)` | `rgba(255,255,255,0.10)` | 列表缩进分隔线与顶栏底边 |

## 2. 同心圆角约定
- **Sheet / 大容器**：外圆角 `24px`，内边距 `12px` → 内元素 `12px`
- **标准卡片 / Grouped List**：`16px`
- **分段控制器槽**：外圆角 `10px`，内边距 `2px` → 滑块 `8px`

## 3. 弹簧动效约定
- **微交互 / 滑块**：Snappy（`visualDuration: 0.28, bounce: 0`）
- **面板展开 / 视图切换**：Smooth（`visualDuration: 0.42, bounce: 0`）
- **Reduced Motion**：开启时所有位移动画收敛至 `0.01ms`
