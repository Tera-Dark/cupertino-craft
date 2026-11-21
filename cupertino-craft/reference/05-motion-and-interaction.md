# 05. 弹簧物理动效与交互响应规范

Apple 界面的"跟手感"源于 WWDC23 提出的直觉弹簧模型：**用感知时长（duration）与回弹系数（bounce）** 取代晦涩的阻尼公式，让每一次展开、切换与回弹都具备真实质量感且随时可打断。

---

## 一、三档标准弹簧预设（Spring Presets）

| 预设档位 | 参数 (`motion/react`) | CSS 近似回退曲线 | 适用交互场景 |
| :--- | :--- | :--- | :--- |
| **Snappy（干脆）** | `{ type: 'spring', visualDuration: 0.28, bounce: 0 }` | `cubic-bezier(0.2, 0, 0, 1)` | 分段控件滑块、开关 Toggle、勾选、按钮按压 |
| **Smooth（顺滑）** | `{ type: 'spring', visualDuration: 0.42, bounce: 0 }` | `cubic-bezier(0.22, 1, 0.36, 1)` | 面板展开、Sheet 抽屉、标签页内容切换 |
| **Playful（微弹）** | `{ type: 'spring', visualDuration: 0.48, bounce: 0.22 }` | `cubic-bezier(0.34, 1.4, 0.64, 1)` | 拖拽吸附、完成徽章、卡片轻弹反馈（克制使用） |

### 严禁事项
- **禁止** 在微交互上使用 `linear` 或超过 `500ms` 的缓慢过渡。
- **禁止** 对 `width`、`height`、`top`、`left`、`margin` 做动画；**仅允许动画合成层属性** `transform`、`opacity`、`filter`。
- **禁止** 让核心内容等待冗长的滚动入场动画才可见（零延迟可达性）。

---

## 二、交互延迟与触觉反馈预算

1. **按压反馈 ≤ 100ms**：主按钮按下时给予轻微物理下沉 `active:scale-[0.98]`，释放时自然回弹。
2. **悬停过渡 150ms**：列表行、导航链接、次级按钮的颜色变化统一为 `transition-colors duration-150`。
3. **可中断性（Interruptibility）**：快速连续点击分段控制器（Segmented Control）时，滑块必须从当前运动位置直接平滑转向新目标，绝不重置卡顿。

---

## 三、交互热区、焦点与无障碍规范

- **触控热区**：移动端与核心操作按钮点击面积 ≥ `44×44px`；桌面端紧凑工具栏按钮 ≥ `32×32px`（可通过透明外扩热区保证视觉紧凑但易于点击）。
- **苹果蓝外焦点环**：仅在键盘导航时显示（`:focus-visible`），点击鼠标时不出现丑陋黑框：
  ```css
  .apple-focus:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.38);
  }
  ```
- **Reduced Motion 强制降级**：在全局样式中监听 `@media (prefers-reduced-motion: reduce)`，将所有位移动画收敛为瞬时或极短淡入淡出。

---

## 四、状态完备性（State Completeness）

每个真实界面组件必须显式设计全部 5 种状态，不得遗漏：
1. **Default（静息态）**：层次克制，不抢眼。
2. **Hover / Active（交互态）**：轻微底色浮起或下沉 `scale(0.98)`。
3. **Loading（加载态）**：几何尺寸与真实内容误差 ≤ 2px 的静谧骨架屏，禁止全屏刺眼菊花转圈。
4. **Empty（空态）**：用一句话说明此处将出现什么 + 1 个直接行动按钮。
5. **Error（错误态）**：内联就地提示原因与恢复动作，绝不使用浏览器原生 `window.alert`。
