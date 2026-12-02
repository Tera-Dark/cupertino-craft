# 04. 语义色彩、Vibrancy 材质与暗黑模式

Apple 从不用"绝对色值"思考颜色，而是用**语义角色（Semantic Roles）**思考：这块区域是底层画布、内容表面、还是抬升浮层？这段文字是一级主信息、还是三级辅助说明？

---

## 一、60-30-10 中性画布纪律

- **60% 中性画布**：微凉的高级灰白（`#F5F5F7`）或深邃低眩光曜石黑（`#0B0B0D`），**避免大面积刺眼纯白 `#FFFFFF` 与纯黑 `#000000` 硬碰硬**。
- **30% 结构表面**：比画布明亮一档的承载表面（浅色 `#FFFFFF`，深色 `#1C1C1E`）与极细发丝分隔线。
- **10% 单一强调色（Accent Tint）**：整套界面只选 **1 个** 主交互色（默认 Apple System Blue：浅色 `#0071E3` / 深色 `#0A84FF`），且只用于主按钮、激活态指示器、输入框聚焦环与关键链接。

---

## 二、完整语义色板（Light / Dark 严格配对）

### 1. 表面层级（Surface Elevation）

| 语义层级 | 浅色模式 (Light) | 深色模式 (Dark) | 用途 |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F5F5F7` | `#0B0B0D` | 页面底层背景画布 |
| `--bg-surface` | `#FFFFFF` | `#161618` | 主卡片、分组列表、主工作区 |
| `--bg-elevated` | `#FFFFFF` (+ 柔影) | `#242426` (+ 1px 高光边) | 弹窗 Sheet、Popover、下拉菜单 |
| `--bg-grouped` | `#ECECF0` | `#2C2C2E` | 分段控制器槽底、输入框底色 |

> **暗黑模式关键原则（Elevation = Lighter）**：在深色模式下，投影几乎不可见，**层级越高，表面灰度必须越亮**（`#0B0B0D` → `#161618` → `#242426` → `#2C2C2E`），并辅以 `1px solid rgba(255,255,255,0.10)` 的顶部微高光边模拟环境反射。

### 2. 四级文字透明度（Label Hierarchy）

不要发明 8 种不同的灰色 Hex，而是用主墨色的透明度构建天然协调的视觉阶梯：

| 文字层级 | 浅色模式 (`#1D1D1F` 基准) | 深色模式 (`#F5F5F7` 基准) | 用途 |
| :--- | :--- | :--- | :--- |
| **Primary Label** | `100%` (`#1D1D1F`) | `100%` (`#F5F5F7`) | 标题、正文、主数值 |
| **Secondary Label** | `66%` (`rgba(29,29,31,0.66)`) | `68%` (`rgba(245,245,247,0.68)`) | 副标题、辅助描述、导航默认态 |
| **Tertiary Label** | `42%` (`rgba(29,29,31,0.42)`) | `42%` (`rgba(245,245,247,0.42)`) | 占位符、时间戳、禁用态 |
| **Separator（发丝线）** | `rgba(0,0,0,0.08)` | `rgba(255,255,255,0.10)` | 列表分隔线、侧栏竖线 |

### 3. 系统语义状态色（禁止仅靠色相表达状态）

| 语义 | 浅色 | 深色（提高明度保对比） | 使用规则 |
| :--- | :--- | :--- | :--- |
| **Accent / Focus** | `#0071E3` | `#0A84FF` | 主操作、选中、链接 |
| **Success** | `#248A3D` | `#30D158` | 必须配文（"已通过"）或对勾图标 |
| **Warning** | `#B25000` | `#FF9F0A` | 必须配文（"需注意"） |
| **Destructive** | `#D70015` | `#FF453A` | 删除、错误、高危确认 |

---

## 三、四档 Vibrancy 毛玻璃材质规范

Apple 毛玻璃之所以通透而非脏灰，核心在于 **`saturate(180%)` 提纯背景色彩** + **1px 内反射高光边**：

```css
/* 1. UltraThin — 悬浮控制条、媒体角标 */
.material-ultrathin {
  background: rgba(255, 255, 255, 0.45);
  backdrop-filter: saturate(180%) blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.35);
}

/* 2. Thin — 顶栏、浮动工具条 */
.material-thin {
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: saturate(180%) blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.48);
}

/* 3. Regular — macOS 侧栏、弹出菜单 Popover（最常用） */
.material-regular {
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: saturate(190%) blur(26px);
  border: 1px solid rgba(0, 0, 0, 0.06);
}

/* 4. Thick — 模态弹窗 Sheet、需要极高文字可读性的浮层 */
.material-thick {
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: saturate(200%) blur(32px);
  border: 1px solid rgba(0, 0, 0, 0.08);
}
```

> **暗色模式对应背景**：分别改为 `rgba(28, 28, 30, 0.42 / 0.60 / 0.74 / 0.86)`，边框统一为 `1px solid rgba(255, 255, 255, 0.12)`。

> **重要分层边界（Standard Materials vs Liquid Glass）**：以上四档标准 Vibrancy 适用于普通半透明容器与内容层柔和分层；若要实现 Apple 2025+ 的 **Liquid Glass（液态玻璃）** 浮动控制层（顶栏、侧栏、底部栏、悬浮操作条）与完整无障碍降级三件套（`prefers-reduced-transparency` / `prefers-contrast: more` / `prefers-reduced-motion`），请直接查阅专项手册 `reference/07-liquid-glass-and-layers.md`。
