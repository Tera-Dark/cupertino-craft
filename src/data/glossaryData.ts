// codex-audit-ignore-file
export interface GlossaryEntry {
  id: string;
  label: string;
  plainSummary: string;
  whyItMatters: string;
  technicalTerm: string;
}

export const GLOSSARY: Record<string, GlossaryEntry> = {
  'two-layer': {
    id: 'two-layer',
    label: '双层材质',
    plainSummary: '把界面严格分成“看东西的内容层”和“点操作的功能浮层”两层，内容纯白实色、浮层轻透微亮。',
    whyItMatters: '既能保留苹果般的精致通透感，又绝不会因为背景糊成一团而看累眼睛。',
    technicalTerm: 'Apple HIG Content vs. Functional Chrome',
  },
  'liquid-glass': {
    id: 'liquid-glass',
    label: '液态玻璃',
    plainSummary: '一种只在导航栏、弹窗、悬浮提示等“浮层”上使用的克制半透明磨砂与边缘高光质感。',
    whyItMatters: '让你清楚感觉到“这是浮在页面之上的操作层”，而不是廉价的满屏毛玻璃。',
    technicalTerm: 'Liquid Glass · saturate(180%) blur(20px) + 1px Rim',
  },
  'spring-motion': {
    id: 'spring-motion',
    label: '弹簧缓动',
    plainSummary: '模拟真实世界物体“快速启动、柔和减速停稳”的物理运动节奏，而不是僵硬的匀速直走。',
    whyItMatters: '人眼天生适应自然界的速度变化，跟手、不眩晕、用久了觉得软件特别“顺滑高级”。',
    technicalTerm: 'Spring Easing · cubic-bezier(0.22, 1, 0.36, 1)',
  },
  'contrast-gate': {
    id: 'contrast-gate',
    label: '对比度达标',
    plainSummary: '用国际通用公式精确算清楚“文字颜色和背景颜色拉开了多少明暗差距”，绝不凭感觉瞎挑浅灰。',
    whyItMatters: '不管在强光下、老旧显示器还是深夜暗色模式下，每一行字都清清楚楚不费眼。',
    technicalTerm: 'WCAG 2.1 AA (≥ 4.5:1) / AAA (≥ 7.0:1)',
  },
  'tabular-nums': {
    id: 'tabular-nums',
    label: '等宽数字',
    plainSummary: '让 0 到 9 每个阿拉伯数字占据完全一样的横向宽度，小数点和竖列天然对齐。',
    whyItMatters: '在价格、代码行数、百分比或实时跳动的数据表里，数字绝不会左右抖动错位。',
    technicalTerm: 'font-variant-numeric: tabular-nums',
  },
  'reading-measure': {
    id: 'reading-measure',
    label: '最佳阅读行宽',
    plainSummary: '把大段正文每行控制在大约 32–38 个汉字以内，绝不让文字从屏幕最左一直铺到最右。',
    whyItMatters: '眼睛读完一行跳回下一行开头时不容易看串行，看长文像翻精致杂志一样轻松。',
    technicalTerm: 'Optimal Measure · max-width: 66ch',
  },
  'semantic-tokens': {
    id: 'semantic-tokens',
    label: '语义变量',
    plainSummary: '不把颜色写死成“纯白/纯黑”，而是起成“主画布色 / 次级文字色 / 提醒色”这样的语义名字。',
    whyItMatters: '未来一键切换浅色、深色、OLED 或任何新品牌皮肤时，全站瞬间换装且绝不漏色块。',
    technicalTerm: 'CSS Custom Properties · var(--cx-*)',
  },
  'hot-swap-pack': {
    id: 'hot-swap-pack',
    label: '热插拔皮肤',
    plainSummary: '在完全不改动按钮位置和布局骨架的前提下，像换手机壳一样瞬间切换整套视觉气质。',
    whyItMatters: '同一套稳固基底既能做成温柔苹果亮色，也能秒变极简深色或深夜纯黑 OLED。',
    technicalTerm: 'Layer 1 Polish Pack · codex-theme-v1',
  },
  'a11y-fallback': {
    id: 'a11y-fallback',
    label: '无障碍降级',
    plainSummary: '自动感知用户操作系统里的“减弱动态效果”和“降低透明度”开关，主动关闭动画与毛玻璃。',
    whyItMatters: '照顾易晕动症、低视力人群与老旧设备，让界面在任何环境下都稳定好用。',
    technicalTerm: 'prefers-reduced-motion & prefers-reduced-transparency',
  },
  'robustness': {
    id: 'robustness',
    label: '界面鲁棒性',
    plainSummary: '不仅“理想数据下好看”，在加载中、没数据、报错、名字超长、手机窄屏等各种极端情况下也不变形。',
    whyItMatters: '这是“花瓶 Demo”和“能直接上线给真实用户用的成熟产品”之间最大的分水岭。',
    technicalTerm: 'UI Robustness · Loading / Empty / Error / Overflow Guards',
  },
  'dual-persona': {
    id: 'dual-persona',
    label: '双人格评审',
    plainSummary: '让 AI 同时扮演“严格盯数据的质检官”和“追求高级审美的设计总监”来审查界面。',
    whyItMatters: '防止做出来的页面要么“合规但土气”，要么“花哨但难用”，两头都稳稳兜住。',
    technicalTerm: 'HIG Reviewer × Independent Studio Design Lead',
  },
  'non-blocking-undo': {
    id: 'non-blocking-undo',
    label: '零弹窗撤销',
    plainSummary: '删除或清空时不弹出烦人的“您确定要删除吗？”确认框，而是立刻生效并在顶部给 4.5 秒一键反悔。',
    whyItMatters: '日常顺手操作零打断，不小心手滑也能秒级无损撤回，流畅又有安全感。',
    technicalTerm: 'Non-Blocking Action + Floating Undo HUD',
  },
  'native-chrome': {
    id: 'native-chrome',
    label: '原生控件接管',
    plainSummary: '把浏览器默认长得最丑、最容易显廉价的下拉菜单、粗滚动条、开关、滑块和自动填充底色，全部统一精雕成同一套苹果质感。',
    whyItMatters: '防止精美页面因为一个直角黑框下拉菜单或灰突突的滚动条“一秒破功”，做到每个死角都耐看。',
    technicalTerm: 'Custom Glass Listbox + templates/controls.css + CX13 Gate',
  },
};
