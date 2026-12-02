import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronRight, Copy, Play, RotateCcw } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';

type LabTab = 'compare' | 'geometry' | 'materials' | 'spring';

const LAB_TABS: { key: LabTab; label: string }[] = [
  { key: 'compare', label: 'AI Slop vs 苹果味' },
  { key: 'geometry', label: '同心圆角数学' },
  { key: 'materials', label: 'Liquid Glass 材质台' },
  { key: 'spring', label: 'WWDC 弹簧物理' },
];

const VIBRANCY_TIERS = [
  {
    id: 'liquid-clear',
    name: 'Liquid Clear',
    cn: '清透液态玻璃',
    blur: 14,
    lightBg: 'rgba(255, 255, 255, 0.34)',
    darkBg: 'rgba(28, 28, 30, 0.34)',
    usage: '仅用于照片/视频等富媒体上方的浮动控制条（亮图需配约 35% 暗遮罩）',
  },
  {
    id: 'liquid-regular',
    name: 'Liquid Regular',
    cn: '标准液态玻璃',
    blur: 26,
    lightBg: 'rgba(255, 255, 255, 0.72)',
    darkBg: 'rgba(28, 28, 30, 0.70)',
    usage: '顶栏、侧栏、底栏与 Popover 等浮动功能层（严禁用于内容卡片）',
  },
  {
    id: 'thin',
    name: 'Standard Thin',
    cn: '轻薄标准材质',
    blur: 20,
    lightBg: 'rgba(255, 255, 255, 0.58)',
    darkBg: 'rgba(28, 28, 30, 0.56)',
    usage: '轻量悬浮工具条、辅助信息浮层',
  },
  {
    id: 'thick',
    name: 'Standard Thick',
    cn: '厚重标准材质',
    blur: 32,
    lightBg: 'rgba(255, 255, 255, 0.88)',
    darkBg: 'rgba(34, 34, 38, 0.88)',
    usage: '模态 Sheet、需要极高阅读对比度的浮层',
  },
] as const;

const SPRING_PRESETS = [
  {
    id: 'linear',
    name: 'Linear（僵硬反例）',
    desc: '匀速起止，缺乏质量与惯性，典型机械感。',
    code: 'transition: transform 350ms linear;',
    transition: { duration: 0.38, ease: 'linear' as const },
  },
  {
    id: 'snappy',
    name: 'Apple Snappy（干脆）',
    desc: 'duration 0.28s · bounce 0 — 开关、分段滑块、即时反馈。',
    code: '{ type: "spring", visualDuration: 0.28, bounce: 0 }',
    transition: { type: 'spring' as const, visualDuration: 0.28, bounce: 0 },
  },
  {
    id: 'smooth',
    name: 'Apple Smooth（顺滑）',
    desc: 'duration 0.44s · bounce 0 — 面板展开、Sheet 抽屉。',
    code: '{ type: "spring", visualDuration: 0.44, bounce: 0 }',
    transition: { type: 'spring' as const, visualDuration: 0.44, bounce: 0 },
  },
  {
    id: 'playful',
    name: 'Apple Playful（微弹）',
    desc: 'duration 0.50s · bounce 0.26 — 拖拽吸附、轻快确认。',
    code: '{ type: "spring", visualDuration: 0.50, bounce: 0.26 }',
    transition: { type: 'spring' as const, visualDuration: 0.5, bounce: 0.26 },
  },
];

export function InteractiveLab() {
  const [activeTab, setActiveTab] = useState<LabTab>('compare');

  // Tab 1: AI Slop vs Cupertino Craft
  const [compareMode, setCompareMode] = useState<'apple' | 'slop'>('apple');

  // Tab 2: Concentric Radius Math
  const [outerRadius, setOuterRadius] = useState<number>(24);
  const [padding, setPadding] = useState<number>(10);
  const innerRadius = Math.max(0, outerRadius - padding);
  const [copiedRadius, setCopiedRadius] = useState(false);

  // Tab 3: Vibrancy & Liquid Glass Materials
  const [materialTier, setMaterialTier] =
    useState<(typeof VIBRANCY_TIERS)[number]['id']>('liquid-regular');
  const [glassTone, setGlassTone] = useState<'light' | 'dark'>('light');
  const [useSaturate, setUseSaturate] = useState<boolean>(true);
  const [reduceTransparency, setReduceTransparency] = useState<boolean>(false);
  const [bgImgError, setBgImgError] = useState(false);
  const [copiedGlass, setCopiedGlass] = useState(false);

  // Tab 4: Spring Physics
  const [springToggled, setSpringToggled] = useState(false);
  const [selectedSpring, setSelectedSpring] = useState<string>('snappy');

  const activeMaterial =
    VIBRANCY_TIERS.find((t) => t.id === materialTier) ?? VIBRANCY_TIERS[1];

  const materialCss = reduceTransparency
    ? `/* prefers-reduced-transparency: reduce 实色回退 */\nbackground: ${
        glassTone === 'light' ? '#FFFFFF' : '#2C2C2E'
      };\nbackdrop-filter: none;\nborder: 1px solid ${
        glassTone === 'light'
          ? 'rgba(0, 0, 0, 0.14)'
          : 'rgba(255, 255, 255, 0.18)'
      };`
    : `background: ${
        glassTone === 'light' ? activeMaterial.lightBg : activeMaterial.darkBg
      };\nbackdrop-filter: ${
        useSaturate ? 'saturate(180%) ' : ''
      }blur(${activeMaterial.blur}px);\nborder: 1px solid ${
        glassTone === 'light'
          ? 'rgba(255, 255, 255, 0.52)'
          : 'rgba(255, 255, 255, 0.14)'
      };\n\n@media (prefers-reduced-transparency: reduce) {\n  background: ${
        glassTone === 'light' ? '#FFFFFF' : '#2C2C2E'
      };\n  backdrop-filter: none;\n}`;

  const copyRadiusSnippet = async () => {
    const code = `<div style={{ borderRadius: '${outerRadius}px', padding: '${padding}px' }}>\n  <div style={{ borderRadius: '${innerRadius}px' }} />\n</div>`;
    await copyToClipboard(code);
    setCopiedRadius(true);
    setTimeout(() => setCopiedRadius(false), 1800);
  };

  const copyGlassSnippet = async () => {
    await copyToClipboard(materialCss);
    setCopiedGlass(true);
    setTimeout(() => setCopiedGlass(false), 1800);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header + Segmented Switch */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-2">
        <div className="space-y-1.5">
          <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]">
            实时苹果味交互实验台
          </h1>
          <p className="text-[14.5px] text-black/60 dark:text-white/62 max-w-[66ch]">
            把 Skill 中的每条量化法则变成亲手可调的实时预览——直观感受为什么这些细微的数学与光学规则决定了一款界面的质感天花板。
          </p>
        </div>

        <div
          role="tablist"
          aria-label="选择实验项目"
          className="inline-flex flex-wrap rounded-[10px] bg-black/[0.05] dark:bg-white/[0.08] p-0.5 self-start lg:self-auto"
        >
          {LAB_TABS.map((t) => {
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(t.key)}
                className={`rounded-[8px] px-3.5 py-1.5 text-[13px] font-medium transition whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: AI SLOP vs APPLE CRAFT */}
      {activeTab === 'compare' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-[22px] bg-white dark:bg-[#161618] p-6 sm:p-8 ring-1 ring-black/[0.06] dark:ring-white/[0.08] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[18px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  同一需求：云存储与同步面板
                </h2>
                <p className="text-[13px] text-black/50 dark:text-white/50 mt-0.5">
                  切换查看未读取 Skill 的通用 AI 默认输出 vs 读取 Cupertino Craft 后的输出
                </p>
              </div>

              <div className="inline-flex rounded-[10px] bg-black/[0.05] dark:bg-white/[0.08] p-0.5">
                <button
                  type="button"
                  onClick={() => setCompareMode('slop')}
                  className={`rounded-[8px] px-3 py-1.5 text-[12.5px] font-medium transition whitespace-nowrap shrink-0 ${
                    compareMode === 'slop'
                      ? 'bg-white dark:bg-[#2C2C2E] text-[#D70015] dark:text-[#FF6961] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                      : 'text-black/55 dark:text-white/55'
                  }`}
                >
                  未约束 AI 默认态
                </button>
                <button
                  type="button"
                  onClick={() => setCompareMode('apple')}
                  className={`rounded-[8px] px-3 py-1.5 text-[12.5px] font-medium transition whitespace-nowrap shrink-0 ${
                    compareMode === 'apple'
                      ? 'bg-white dark:bg-[#2C2C2E] text-[#0071E3] dark:text-[#64D2FF] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                      : 'text-black/55 dark:text-white/55'
                  }`}
                >
                  Cupertino Craft 规范态
                </button>
              </div>
            </div>

            {/* Live Simulated UI Canvas */}
            <div className="rounded-[18px] bg-[#F5F5F7] dark:bg-[#0B0B0D] p-5 sm:p-7 ring-1 ring-black/[0.05] dark:ring-white/[0.06]">
              {compareMode === 'slop' ? (
                /* Deliberate AI Slop anti-pattern specimen inside sandbox */
                <div className="rounded-2xl bg-slate-900 p-5 text-white border border-purple-500/30 shadow-xl space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span className="font-mono text-[11px] uppercase tracking-widest text-purple-300">
                        // CLOUD_SYNC_V4.2
                      </span>
                    </div>
                    <span className="rounded-full bg-purple-500/20 border border-purple-400/40 px-2.5 py-0.5 text-[11px] text-purple-200">
                      AI Powered ✨
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-indigo-500/20 border border-indigo-400/30 px-2 py-0.5 text-[11px] text-indigo-200">
                      Pro Tier
                    </span>
                    <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 text-[11px] text-emerald-200">
                      99.9% Healthy
                    </span>
                    <span className="rounded-full bg-sky-500/20 border border-sky-400/30 px-2 py-0.5 text-[11px] text-sky-200">
                      Auto Sync
                    </span>
                  </div>

                  <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                    赋能您的下一代智能云端空间！
                  </h3>

                  {/* Nested cards-in-cards + thick left border */}
                  <div className="space-y-2.5">
                    <div className="rounded-2xl bg-slate-800/80 border border-slate-700 border-l-4 border-l-purple-500 p-3.5">
                      <div className="flex justify-between text-sm">
                        <span>照片图库备份</span>
                        <span className="text-purple-300 font-bold">128.4 GB</span>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-slate-800/80 border border-slate-700 border-l-4 border-l-cyan-500 p-3.5">
                      <div className="flex justify-between text-sm">
                        <span>文稿与桌面同步</span>
                        <span className="text-cyan-300 font-bold">42.1 GB</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCompareMode('apple')}
                    className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-2.5 text-sm font-semibold text-white"
                  >
                    立即无缝升级云端体验 ✨
                  </button>
                </div>
              ) : (
                /* Authentic Cupertino Craft specimen */
                <div className="space-y-5">
                  <div className="flex items-end justify-between gap-4 px-1">
                    <div>
                      <div className="text-[12.5px] text-black/48 dark:text-white/48">
                        iCloud+ · 2 TB 方案 · 已用 170.5 GB
                      </div>
                      <h3 className="mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                        云端存储空间
                      </h3>
                    </div>
                    <span className="font-mono text-[13px] font-medium text-black/55 dark:text-white/55 tabular-nums">
                      8.5% 已用
                    </span>
                  </div>

                  {/* Clean Apple storage segmented bar */}
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/[0.07] dark:bg-white/[0.10] flex">
                    <div className="h-full bg-[#0071E3] dark:bg-[#0A84FF]" style={{ width: '58%' }} />
                    <div className="h-full bg-[#34C759] dark:bg-[#30D158] ml-0.5" style={{ width: '20%' }} />
                  </div>

                  {/* Grouped Inset List — zero nested bordered boxes */}
                  <div className="overflow-hidden rounded-[16px] bg-white dark:bg-[#1C1C1E] ring-1 ring-black/[0.06] dark:ring-white/[0.08]">
                    {[
                      { name: '照片图库', sub: '上次同步：2 分钟前', size: '128.4 GB' },
                      { name: '文稿与桌面', sub: '已开启跨设备实时同步', size: '42.1 GB' },
                    ].map((row, idx) => (
                      <React.Fragment key={row.name}>
                        {idx > 0 && (
                          <div className="ml-4 h-px bg-black/[0.07] dark:bg-white/[0.08]" />
                        )}
                        <div className="flex items-center justify-between px-4 py-3.5">
                          <div>
                            <div className="text-[15px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                              {row.name}
                            </div>
                            <div className="text-[12.5px] text-black/48 dark:text-white/48">
                              {row.sub}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[14px] text-black/62 dark:text-white/62 tabular-nums">
                              {row.size}
                            </span>
                            <ChevronRight className="h-4 w-4 text-black/28 dark:text-white/28" strokeWidth={1.75} />
                          </div>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="flex items-center justify-between px-1 pt-1">
                    <span className="text-[12.5px] text-black/48 dark:text-white/48">
                      剩余可用空间 1.83 TB
                    </span>
                    <button
                      type="button"
                      onClick={() => setCompareMode('slop')}
                      className="rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] active:scale-[0.98] px-4 py-2 text-[13.5px] font-medium text-white transition whitespace-nowrap shrink-0"
                    >
                      管理存储方案
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Transformation Breakdown */}
          <div className="lg:col-span-5 rounded-[22px] bg-white dark:bg-[#161618] p-6 ring-1 ring-black/[0.06] dark:ring-white/[0.08] space-y-4">
            <h3 className="text-[16px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              Skill 生效的 6 项关键改造
            </h3>
            <div className="space-y-3">
              {[
                {
                  rule: 'G01',
                  title: '拆解卡片套卡片',
                  detail: '用单层 Grouped Inset List + 16px 左侧缩进发丝线替代多层嵌套盒。',
                },
                {
                  rule: 'A01',
                  title: '静态元数据去胶囊化',
                  detail: '移除 4 个彩色圆角徽章，收束为顶栏一行安静纯文本 + · 分隔符。',
                },
                {
                  rule: 'A02 / A03',
                  title: '清除粗彩条与假状态点',
                  detail: '删掉 border-l-4 紫青竖条、绿色圆点和 // CLOUD_SYNC_V4.2 代码前缀。',
                },
                {
                  rule: 'C01',
                  title: '60-30-10 单主色克制',
                  detail: '去掉紫粉霓虹渐变按钮，主操作统一为单一 Apple System Blue。',
                },
                {
                  rule: 'T01 / T02',
                  title: '光学字距 + 等宽数字',
                  detail: '标题收紧 -0.02em，存储容量 128.4 GB 与 42.1 GB 严格 tabular-nums 对齐。',
                },
                {
                  rule: 'M03',
                  title: 'Apple 式克制微文案',
                  detail: '把"立即无缝升级云端体验 ✨"改为直白准确的"管理存储方案"。',
                },
              ].map((item) => (
                <div
                  key={item.rule}
                  className="rounded-[12px] bg-[#F5F5F7] dark:bg-[#1C1C1E] p-3.5"
                >
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    <span className="font-mono text-[11.5px] text-[#0071E3] dark:text-[#64D2FF]">
                      {item.rule}
                    </span>
                    <span>{item.title}</span>
                  </div>
                  <p className="mt-1 text-[13px] leading-[1.55] text-black/60 dark:text-white/62">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CONCENTRIC RADIUS MATH */}
      {activeTab === 'geometry' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 rounded-[22px] bg-white dark:bg-[#161618] p-6 sm:p-7 ring-1 ring-black/[0.06] dark:ring-white/[0.08] space-y-6">
            <div>
              <h2 className="text-[18px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                同心圆角公式推算器
              </h2>
              <p className="mt-1 text-[13.5px] leading-[1.6] text-black/58 dark:text-white/60">
                拖动外圆角与内边距，观察右侧视觉放大图：当内圆角等于外圆角减去内边距时，内外弧线圆心重合，转角厚度处处相等。
              </p>
            </div>

            <div className="rounded-[14px] bg-[#F5F5F7] dark:bg-[#1C1C1E] p-4 font-mono text-[14px] text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
              r_inner = max(0, {outerRadius} - {padding}) ={' '}
              <span className="font-semibold text-[#0071E3] dark:text-[#64D2FF]">
                {innerRadius}px
              </span>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-[13.5px] mb-2">
                  <span className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                    外层圆角 (r_outer)
                  </span>
                  <span className="font-mono text-black/60 dark:text-white/60 tabular-nums">
                    {outerRadius}px
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="外层圆角像素值"
                  min={12}
                  max={40}
                  step={2}
                  value={outerRadius}
                  onChange={(e) => setOuterRadius(Number(e.target.value))}
                  className="w-full accent-[#0071E3]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[13.5px] mb-2">
                  <span className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                    容器内边距 (padding)
                  </span>
                  <span className="font-mono text-black/60 dark:text-white/60 tabular-nums">
                    {padding}px
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="容器内边距像素值"
                  min={4}
                  max={24}
                  step={2}
                  value={padding}
                  onChange={(e) => setPadding(Number(e.target.value))}
                  className="w-full accent-[#0071E3]"
                />
              </div>

              {innerRadius === 0 && (
                <p className="rounded-[10px] bg-[#0071E3]/[0.06] dark:bg-[#0A84FF]/[0.12] px-3.5 py-2.5 text-[12.5px] leading-[1.55] text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80">
                  当 padding ≥ r_outer 时公式收敛为 0px；此时内部组件不再受外框弧度牵引，可按组件独立标准圆角（8px–10px）设定。
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={copyRadiusSnippet}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-black/[0.05] hover:bg-black/[0.09] dark:bg-white/[0.09] dark:hover:bg-white/[0.15] px-4 py-2.5 text-[13.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] transition"
            >
              {copiedRadius ? (
                <>
                  <Check className="h-4 w-4 text-[#248A3D] dark:text-[#30D158]" strokeWidth={1.75} />
                  <span>已复制 JSX 圆角代码</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.75} />
                  <span>复制当前圆角数值代码</span>
                </>
              )}
            </button>
          </div>

          {/* Side-by-side optical preview */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Naive broken equal radius */}
            <div className="rounded-[22px] bg-white dark:bg-[#161618] p-6 ring-1 ring-black/[0.06] dark:ring-white/[0.08] space-y-4">
              <div className="text-[13px] font-semibold text-[#D70015] dark:text-[#FF6961]">
                错误 · 内外等值 ({outerRadius}px / {outerRadius}px)
              </div>
              <div className="flex items-center justify-center py-4">
                <div
                  className="w-full max-w-[260px] bg-black/[0.08] dark:bg-white/[0.12] transition-all duration-150"
                  style={{
                    borderRadius: `${outerRadius}px`,
                    padding: `${padding}px`,
                  }}
                >
                  <div
                    className="h-40 w-full bg-white dark:bg-[#242426] ring-1 ring-black/[0.08] dark:ring-white/[0.10] flex flex-col items-center justify-center p-4 text-center"
                    style={{ borderRadius: `${outerRadius}px` }}
                  >
                    <span className="font-mono text-[13px] text-black/45 dark:text-white/45 tabular-nums">
                      r_inner = {outerRadius}px
                    </span>
                    <span className="mt-1 text-[13px] text-black/65 dark:text-white/65">
                      四角斜边明显变厚挤压
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Apple Concentric */}
            <div className="rounded-[22px] bg-white dark:bg-[#161618] p-6 ring-1 ring-[#0071E3]/30 dark:ring-[#0A84FF]/40 space-y-4">
              <div className="text-[13px] font-semibold text-[#248A3D] dark:text-[#30D158]">
                Apple 同心 ({outerRadius}px / {innerRadius}px)
              </div>
              <div className="flex items-center justify-center py-4">
                <div
                  className="w-full max-w-[260px] bg-[#0071E3]/[0.14] dark:bg-[#0A84FF]/[0.22] transition-all duration-150"
                  style={{
                    borderRadius: `${outerRadius}px`,
                    padding: `${padding}px`,
                  }}
                >
                  <div
                    className="h-40 w-full bg-white dark:bg-[#242426] ring-1 ring-black/[0.06] dark:ring-white/[0.10] flex flex-col items-center justify-center p-4 text-center"
                    style={{ borderRadius: `${innerRadius}px` }}
                  >
                    <span className="font-mono text-[13px] font-medium text-[#0071E3] dark:text-[#64D2FF] tabular-nums">
                      r_inner = {innerRadius}px
                    </span>
                    <span className="mt-1 text-[13px] text-black/65 dark:text-white/65">
                      内外弧线严格平行同心
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: VIBRANCY MATERIALS */}
      {activeTab === 'materials' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 rounded-[22px] bg-white dark:bg-[#161618] p-6 ring-1 ring-black/[0.06] dark:ring-white/[0.08] space-y-5">
            <div>
              <h2 className="text-[18px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                Liquid Glass 与 Vibrancy 材质调校
              </h2>
              <p className="mt-1 text-[13.5px] text-black/58 dark:text-white/60">
                玻璃仅用于浮动功能层（严禁用于内容卡片或玻璃套玻璃）。尝试切换 <span className="font-mono text-[12.5px]">saturate(180%)</span> 与无障碍降透明度回退。
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-[12.5px] font-medium text-black/50 dark:text-white/50">
                材质厚度档位
              </div>
              <div className="grid grid-cols-2 gap-2">
                {VIBRANCY_TIERS.map((tier) => {
                  const active = tier.id === materialTier;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setMaterialTier(tier.id)}
                      className={`rounded-[10px] px-3 py-2.5 text-left transition ${
                        active
                          ? 'bg-[#0071E3]/[0.10] dark:bg-[#0A84FF]/[0.18] ring-1 ring-[#0071E3]/40 text-[#0071E3] dark:text-[#64D2FF]'
                          : 'bg-[#F5F5F7] dark:bg-[#1C1C1E] text-[#1D1D1F] dark:text-[#F5F5F7]'
                      }`}
                    >
                      <div className="text-[13.5px] font-semibold">{tier.name}</div>
                      <div className="text-[11.5px] opacity-70">{tier.cn}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
              <span className="text-[13.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                玻璃明暗基底
              </span>
              <div className="inline-flex rounded-[9px] bg-black/[0.05] dark:bg-white/[0.08] p-0.5">
                {(['light', 'dark'] as const).map((tone) => (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => setGlassTone(tone)}
                    className={`rounded-[7px] px-3 py-1 text-[12.5px] font-medium transition ${
                      glassTone === tone
                        ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-xs'
                        : 'text-black/55 dark:text-white/55'
                    }`}
                  >
                    {tone === 'light' ? '浅色玻璃' : '深色玻璃'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-[13.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                  色彩提纯 saturate(180%)
                </div>
                <div className="text-[12px] text-black/48 dark:text-white/48">
                  Apple 通透感核心秘诀
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-label="切换色彩提纯 saturate(180%)"
                aria-checked={useSaturate}
                disabled={reduceTransparency}
                onClick={() => setUseSaturate((v) => !v)}
                className={`relative h-7 w-12 rounded-full transition-colors disabled:opacity-40 ${
                  useSaturate ? 'bg-[#34C759]' : 'bg-black/15 dark:bg-white/20'
                }`}
              >
                <span
                  className={`block h-6 w-6 rounded-full bg-white shadow transition-transform ${
                    useSaturate ? 'translate-x-[22px]' : 'translate-x-[2px]'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-[13.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                  模拟降低透明度降级
                </div>
                <div className="text-[12px] text-black/48 dark:text-white/48">
                  prefers-reduced-transparency 回退实色表面
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-label="切换降低透明度无障碍降级模拟"
                aria-checked={reduceTransparency}
                onClick={() => setReduceTransparency((v) => !v)}
                className={`relative h-7 w-12 rounded-full transition-colors ${
                  reduceTransparency ? 'bg-[#0071E3] dark:bg-[#0A84FF]' : 'bg-black/15 dark:bg-white/20'
                }`}
              >
                <span
                  className={`block h-6 w-6 rounded-full bg-white shadow transition-transform ${
                    reduceTransparency ? 'translate-x-[22px]' : 'translate-x-[2px]'
                  }`}
                />
              </button>
            </div>

            <div className="rounded-[12px] bg-[#F5F5F7] dark:bg-[#111113] p-3.5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-[11.5px] text-black/45 dark:text-white/45">
                  CSS 输出
                </span>
                <button
                  type="button"
                  onClick={copyGlassSnippet}
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-[#0071E3] dark:text-[#64D2FF]"
                >
                  {copiedGlass ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>已复制</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>复制 CSS</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto font-mono text-[12px] leading-[1.6] text-[#1D1D1F] dark:text-[#E5E5EA]">
                {materialCss}
              </pre>
            </div>
          </div>

          {/* Live Wallpaper Glass Stage */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-[22px] min-h-[420px] flex items-center justify-center p-6 sm:p-10 ring-1 ring-black/[0.08] dark:ring-white/[0.10] bg-[#162040]">
            {!bgImgError ? (
              <img
                src="/src/assets/images/material_backdrop_waves_1795250542213.jpg"
                alt="用于实时观测毛玻璃透光折射效果的抽象光波桌面背景"
                referrerPolicy="no-referrer"
                onError={() => setBgImgError(true)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#1B2A59] via-[#2B4B8C] to-[#13182E]" />
            )}

            {/* Floating Apple Material Sheet */}
            <div
              className="relative z-10 w-full max-w-[380px] rounded-[20px] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.28)] transition-all duration-200"
              style={{
                backgroundColor: reduceTransparency
                  ? glassTone === 'light'
                    ? '#FFFFFF'
                    : '#2C2C2E'
                  : glassTone === 'light'
                    ? activeMaterial.lightBg
                    : activeMaterial.darkBg,
                backdropFilter: reduceTransparency
                  ? 'none'
                  : `${useSaturate ? 'saturate(180%) ' : ''}blur(${
                      activeMaterial.blur
                    }px)`,
                WebkitBackdropFilter: reduceTransparency
                  ? 'none'
                  : `${useSaturate ? 'saturate(180%) ' : ''}blur(${
                      activeMaterial.blur
                    }px)`,
                border: reduceTransparency
                  ? glassTone === 'light'
                    ? '1px solid rgba(0, 0, 0, 0.14)'
                    : '1px solid rgba(255, 255, 255, 0.22)'
                  : glassTone === 'light'
                    ? '1px solid rgba(255, 255, 255, 0.55)'
                    : '1px solid rgba(255, 255, 255, 0.16)',
              }}
            >
              <div
                className={`text-[12px] font-mono ${
                  glassTone === 'light' ? 'text-black/55' : 'text-white/60'
                }`}
              >
                {reduceTransparency
                  ? 'Reduced Transparency · 实色高对比回退'
                  : `Functional Layer · ${activeMaterial.name} · blur(${activeMaterial.blur}px)`}
              </div>
              <h3
                className={`mt-1.5 text-[20px] font-semibold tracking-[-0.02em] ${
                  glassTone === 'light' ? 'text-[#1D1D1F]' : 'text-[#F5F5F7]'
                }`}
              >
                {activeMaterial.cn}浮层
              </h3>
              <p
                className={`mt-2 text-[14px] leading-[1.6] ${
                  glassTone === 'light' ? 'text-black/72' : 'text-white/75'
                }`}
              >
                适用场景：{activeMaterial.usage}。背景光波透过功能浮层时保留柔和色彩与空间方位感，文字依然清晰锐利。
              </p>
              <div
                className={`mt-5 pt-3.5 border-t flex items-center justify-between text-[12.5px] ${
                  glassTone === 'light'
                    ? 'border-black/10 text-black/60'
                    : 'border-white/12 text-white/60'
                }`}
              >
                <span>
                  {reduceTransparency
                    ? '模式：实色降级'
                    : `色彩提纯：${useSaturate ? '开启 (180%)' : '关闭 (发灰)'}`}
                </span>
                <span className="font-mono tabular-nums">
                  {reduceTransparency ? '1px 清晰边框' : '1px 反射边'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: WWDC SPRING PHYSICS */}
      {activeTab === 'spring' && (
        <div className="rounded-[22px] bg-white dark:bg-[#161618] p-6 sm:p-8 ring-1 ring-black/[0.06] dark:ring-white/[0.08] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-[18px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                WWDC 弹簧物理对比轨道
              </h2>
              <p className="mt-1 text-[13.5px] text-black/58 dark:text-white/60">
                点击「触发运动」反复来回打断，直观体会 Apple 弹簧（零滞后、可中断、自然收尾）与机械线性过渡的差异。
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSpringToggled((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] active:scale-[0.98] px-5 py-2 text-[13.5px] font-medium text-white transition whitespace-nowrap shrink-0"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{springToggled ? '反向触发' : '触发运动'}</span>
              </button>
              <button
                type="button"
                onClick={() => setSpringToggled(false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] hover:bg-black/[0.09] dark:bg-white/[0.09] dark:hover:bg-white/[0.15] px-4 py-2 text-[13.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] transition whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>复位</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {SPRING_PRESETS.map((preset) => {
              const isSelected = selectedSpring === preset.id;
              return (
                <div
                  key={preset.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setSelectedSpring(preset.id);
                    setSpringToggled((v) => !v);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedSpring(preset.id);
                      setSpringToggled((v) => !v);
                    }
                  }}
                  className={`cursor-pointer rounded-[16px] p-4 sm:p-5 transition ${
                    isSelected
                      ? 'bg-[#0071E3]/[0.05] dark:bg-[#0A84FF]/[0.10] ring-1 ring-[#0071E3]/30 dark:ring-[#0A84FF]/40'
                      : 'bg-[#F5F5F7] dark:bg-[#1C1C1E]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5">
                    <div>
                      <div className="text-[14.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {preset.name}
                      </div>
                      <div className="text-[12.5px] text-black/55 dark:text-white/55">
                        {preset.desc}
                      </div>
                    </div>
                    <code className="font-mono text-[11.5px] text-black/55 dark:text-white/55 bg-white/80 dark:bg-black/25 rounded-[6px] px-2.5 py-1 self-start sm:self-auto">
                      {preset.code}
                    </code>
                  </div>

                  {/* Motion Track */}
                  <div
                    className={`relative h-10 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.08] p-1 flex items-center ${
                      springToggled ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <motion.div
                      layout
                      transition={preset.transition}
                      className={`h-8 w-24 rounded-full shadow-sm flex items-center justify-center text-[12px] font-medium text-white shrink-0 ${
                        preset.id === 'linear'
                          ? 'bg-black/45 dark:bg-white/35'
                          : 'bg-[#0071E3] dark:bg-[#0A84FF]'
                      }`}
                    >
                      {preset.id === 'linear' ? 'Linear' : 'Spring'}
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
