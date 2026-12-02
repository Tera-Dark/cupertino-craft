import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  FileCode2,
  Layers,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { SKILL_FILES } from '../data/skillFiles';
import { ANTI_SLOP_RULES, CUPERTINO_COMMANDS } from '../data/commandsAndRules';

interface OverviewSectionProps {
  onNavigate: (tab: 'files' | 'commands' | 'lab' | 'audit') => void;
  onCopyCombined: () => void;
  onDownloadZip: () => void;
  combinedCopied: boolean;
}

const SURFACE_MODES = [
  {
    id: 'showcase',
    name: 'Showcase',
    cn: '展示说服',
    reference: 'Apple.com 产品页 / 发布页',
    density: '高留白 · 单屏 1 主视觉焦点',
    typography: 'Display 44–56px · 紧字距 -0.03em · 平衡换行',
    layout: '顶栏严格 3 区契约 + 宽幅视觉休憩 + 2~3 列 Bento 格',
    ruleHighlight: '用 40% 留白与单主色按钮聚焦注意力，不堆叠多栏小卡片。',
  },
  {
    id: 'utility',
    name: 'Utility',
    cn: '效率工具',
    reference: 'macOS Finder / Notes / 系统设置',
    density: '紧凑有序 · 信息高密度扫读',
    typography: 'Headline 17px + Subhead 14px + Tabular Numerals',
    layout: '240–260px 毛玻璃侧栏 + 主工作区 + Grouped Inset List',
    ruleHighlight: '用 1px 左侧缩进发丝线替代嵌套边框，列表行高稳定 40–44px。',
  },
  {
    id: 'reading',
    name: 'Reading',
    cn: '深度阅读',
    reference: 'Apple Developer Docs / Books',
    density: '舒展呼吸 · 零视觉干扰',
    typography: '正文 16px · 中文行高 1.65 · 行宽 60–68ch',
    layout: '固定阅读列宽 + 语义层级标题 + 静谧代码块',
    ruleHighlight: '绝不让正文横跨整个 1440px 屏幕，靠灰度阶梯而非边框分层。',
  },
  {
    id: 'ambient',
    name: 'Ambient',
    cn: '沉浸媒体',
    reference: 'Apple Music / Photos / visionOS',
    density: '内容撑满 · 浮层退隐边缘',
    typography: '高对比测光文字 + 渐变遮罩 Scrim (≥ 4.5:1)',
    layout: 'UltraThin / Thin Vibrancy 毛玻璃控件悬浮于内容上方',
    ruleHighlight: '毛玻璃必配 saturate(180%) 提纯底色，吸顶浮层总高 ≤ 15%。',
  },
] as const;

export function OverviewSection({
  onNavigate,
  onCopyCombined,
  onDownloadZip,
  combinedCopied,
}: OverviewSectionProps) {
  const [activeMode, setActiveMode] = useState<(typeof SURFACE_MODES)[number]['id']>('utility');
  const [imgError, setImgError] = useState(false);

  const selectedMode = SURFACE_MODES.find((m) => m.id === activeMode) ?? SURFACE_MODES[1];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-4">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-[24px] bg-white dark:bg-[#161618] p-8 sm:p-10 ring-1 ring-black/[0.06] dark:ring-white/[0.09]">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-[13px] font-medium text-black/50 dark:text-white/50">
              <span>Impeccable 架构</span>
              <span aria-hidden="true">·</span>
              <span>Apple 2026 HIG × Liquid Glass</span>
              <span aria-hidden="true">·</span>
              <span>{SKILL_FILES.length + 1} 份 GitHub 就绪文件</span>
            </div>

            <h1 className="text-[36px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7]">
              让任何未训练的 AI，都能写出克制的苹果味界面。
            </h1>

            <p className="text-[15.5px] leading-[1.68] text-black/65 dark:text-white/68 max-w-[54ch]">
              Cupertino Craft 将 <span className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">Impeccable</span> 的模块化 Skill 路由与确定性检测，与 <span className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">Apple 2026 八大原则、Liquid Glass 双层架构、五透镜评审法及跨端词表</span> 深度融合，让模型既守住几何与无障碍红线，又不把产品磨平成无聊白板。
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-black/[0.07] dark:border-white/[0.09] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onDownloadZip}
              className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] active:scale-[0.98] px-5 py-2.5 text-[14px] font-medium text-white transition whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" strokeWidth={1.75} />
              <span>下载完整 Skill 包 (.zip)</span>
            </button>

            <button
              type="button"
              onClick={onCopyCombined}
              className="inline-flex items-center gap-2 rounded-full bg-black/[0.05] hover:bg-black/[0.09] dark:bg-white/[0.09] dark:hover:bg-white/[0.14] active:scale-[0.98] px-5 py-2.5 text-[14px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] transition whitespace-nowrap shrink-0"
            >
              {combinedCopied ? (
                <>
                  <Check className="h-4 w-4 text-[#248A3D] dark:text-[#30D158]" strokeWidth={1.75} />
                  <span>已复制合并版 Prompt</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.75} />
                  <span>复制单文件 Prompt</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Studio Material Visual */}
        <div className="lg:col-span-6 relative overflow-hidden rounded-[24px] bg-[#E8E9EC] dark:bg-[#1C1C1E] ring-1 ring-black/[0.06] dark:ring-white/[0.09] min-h-[300px]">
          {!imgError ? (
            <img
              src="/src/assets/images/hero_cupertino_glass_1795250542273.jpg"
              alt="精密加工的阳极氧化铝合金与磨砂光学圆角玻璃模型，诠释 Cupertino Craft 的同心圆角与材质层级哲学"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ECEEF2] to-[#D8DCE3] dark:from-[#1C1C1E] dark:to-[#2C2C2E] p-8">
              <div className="text-center space-y-2">
                <Layers className="mx-auto h-10 w-10 text-black/30 dark:text-white/30" strokeWidth={1.5} />
                <p className="text-[14px] text-black/50 dark:text-white/50">Cupertino Craft 材质与几何模型</p>
              </div>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-6 sm:p-7">
            <p className="text-[13px] font-medium text-white/75">
              Clarity · Deference · Depth
            </p>
            <p className="mt-1 text-[16px] font-medium text-white leading-[1.4]">
              连续曲率、同心半径与光学材质——把工业设计秩序写进每一份 Skill 规范。
            </p>
          </div>
        </div>
      </section>

      {/* Core Metric / Architecture Strip (Full-Width Row Below Hero) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { value: `${SKILL_FILES.length + 1} 份`, label: 'GitHub 就绪 Skill 文件', note: 'SKILL.md + 9 手册 + 3 端入口 + 合并版' },
          { value: `${CUPERTINO_COMMANDS.length} 条`, label: '/cupertino 指令', note: '覆盖规划、液态玻璃、主见重构与审计' },
          { value: `${ANTI_SLOP_RULES.length} 条`, label: '确定性反 AI 味规则', note: '按 P0 / P1 / P2 客观定位源码破绽' },
          { value: '6 大端', label: '跨平台原生映射', note: 'Web · SwiftUI · Tauri · Electron · Flutter · RN' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-[18px] bg-white dark:bg-[#161618] p-5 ring-1 ring-black/[0.06] dark:ring-white/[0.08]"
          >
            <div className="font-mono text-[26px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
              {stat.value}
            </div>
            <div className="mt-1 text-[14px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
              {stat.label}
            </div>
            <div className="mt-1 text-[12.5px] text-black/50 dark:text-white/50 leading-[1.45]">
              {stat.note}
            </div>
          </div>
        ))}
      </section>

      {/* Why Impeccable + Apple Philosophy Works for Untrained Models */}
      <section className="space-y-6">
        <div className="max-w-[64ch] space-y-2">
          <h2 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]">
            为什么未训练模型读完就能出"苹果味"？
          </h2>
          <p className="text-[15px] leading-[1.65] text-black/62 dark:text-white/65">
            只给 AI 说"帮我做苹果风"，它会输出惨白卡片、糊成一团的毛玻璃和滥用圆角。Cupertino Craft 借用 Impeccable 的工程骨架，把抽象品味拆解为四层可执行约束：
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              index: '01',
              title: '先仲裁，再落笔',
              subtitle: 'Order of Resolution',
              desc: '在 SKILL.md 首节写入 1→5 严格冲突仲裁序（功能 → 无障碍 → 几何数学 → 内容层级 → 材质动效），确保模型绝不为了炫技牺牲可读性与布局稳健。',
            },
            {
              index: '02',
              title: '用数学公式取代形容词',
              subtitle: 'Executable Formulas',
              desc: '不说"圆角要和谐"，直接给 r_inner = max(0, r_outer - padding)；不说"标题要高级"，直接给 ≥24px 紧字距 -0.025em、正文 60–68ch 与 tabular-nums。',
            },
            {
              index: '03',
              title: '五透镜评审与工作室主见',
              subtitle: 'Five Lenses × Craft POV',
              desc: `引入 /cupertino glass、/cupertino craft、/cupertino critique 等 ${CUPERTINO_COMMANDS.length} 条指令与 ${ANTI_SLOP_RULES.length} 条确定性规则，杜绝“伪高级模板味”与 Liquid Glass 滥用。`,
            },
          ].map((pillar) => (
            <div
              key={pillar.index}
              className="rounded-[20px] bg-white dark:bg-[#161618] p-7 ring-1 ring-black/[0.06] dark:ring-white/[0.08] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[12.5px] font-mono text-black/45 dark:text-white/45">
                  <span>{pillar.index}</span>
                  <span>{pillar.subtitle}</span>
                </div>
                <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-black/62 dark:text-white/65">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Surface Modes Interactive Selector */}
      <section className="rounded-[24px] bg-white dark:bg-[#161618] p-7 sm:p-9 ring-1 ring-black/[0.06] dark:ring-white/[0.08] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
              四种界面模式路由（Surface Modes）
            </h2>
            <p className="text-[14.5px] text-black/60 dark:text-white/62">
              融合 Impeccable v4 模式分类与 Apple 四大产品原型，动手前先定模式，避免官网与后台风格串味。
            </p>
          </div>

          <div
            role="tablist"
            aria-label="选择界面模式"
            className="inline-flex rounded-[10px] bg-black/[0.05] dark:bg-white/[0.08] p-0.5 self-start sm:self-auto"
          >
            {SURFACE_MODES.map((m) => {
              const active = m.id === activeMode;
              return (
                <button
                  key={m.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveMode(m.id)}
                  className={`rounded-[8px] px-3.5 py-1.5 text-[13px] font-medium transition whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                      : 'text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white'
                  }`}
                >
                  {m.cn}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
          <div className="md:col-span-5 rounded-[16px] bg-[#F5F5F7] dark:bg-[#1C1C1E] p-6 flex flex-col justify-between">
            <div>
              <div className="text-[12.5px] font-mono text-[#0071E3] dark:text-[#0A84FF]">
                Mode · {selectedMode.name}
              </div>
              <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                {selectedMode.cn}模式
              </h3>
              <p className="mt-1.5 text-[13.5px] text-black/55 dark:text-white/55">
                参考原型：{selectedMode.reference}
              </p>
            </div>
            <p className="mt-6 text-[14px] leading-[1.6] text-[#1D1D1F]/85 dark:text-[#F5F5F7]/85">
              {selectedMode.ruleHighlight}
            </p>
          </div>

          <div className="md:col-span-7 overflow-hidden rounded-[16px] bg-[#FBFBFD] dark:bg-[#1C1C1E] ring-1 ring-black/[0.06] dark:ring-white/[0.08]">
            {[
              { k: '空间密度', v: selectedMode.density },
              { k: '排版纪律', v: selectedMode.typography },
              { k: '骨架结构', v: selectedMode.layout },
            ].map((row, idx) => (
              <React.Fragment key={row.k}>
                {idx > 0 && <div className="ml-5 h-px bg-black/[0.07] dark:bg-white/[0.08]" />}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 px-5 py-4">
                  <span className="text-[13.5px] font-medium text-black/50 dark:text-white/50 shrink-0">
                    {row.k}
                  </span>
                  <span className="text-[14.5px] text-[#1D1D1F] dark:text-[#F5F5F7] sm:text-right">
                    {row.v}
                  </span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Workspace Entry Cards */}
      <section className="space-y-5">
        <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
          深入工作台
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              tab: 'files' as const,
              icon: FileCode2,
              title: 'Skill 文件浏览器',
              desc: '逐份阅读 SKILL.md、9 篇专项手册、多 Agent 入口与 tokens.css，一键复制或打包下载。',
            },
            {
              tab: 'commands' as const,
              icon: Layers,
              title: `${CUPERTINO_COMMANDS.length} 条 /cupertino 指令`,
              desc: '用精确动词控制 AI 调校排版、同心圆角、Liquid Glass、主见重构与五透镜评审。',
            },
            {
              tab: 'lab' as const,
              icon: Sliders,
              title: '实时苹果味实验台',
              desc: '亲手对比 AI Slop vs 苹果味、推算同心圆角、测试 Liquid Glass 降级与 WWDC 弹簧。',
            },
            {
              tab: 'audit' as const,
              icon: ShieldCheck,
              title: `${ANTI_SLOP_RULES.length} 条反 AI 味审计`,
              desc: '逐条查看 ❌ 常见 AI 错法与 ✅ Apple 规范写法，一键复制源码审查指令。',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.tab}
                type="button"
                onClick={() => onNavigate(item.tab)}
                className="group text-left rounded-[20px] bg-white dark:bg-[#161618] p-6 ring-1 ring-black/[0.06] dark:ring-white/[0.08] hover:ring-[#0071E3]/40 dark:hover:ring-[#0A84FF]/50 transition flex flex-col justify-between"
              >
                <div>
                  <Icon
                    className="h-5 w-5 text-[#0071E3] dark:text-[#0A84FF]"
                    strokeWidth={1.75}
                  />
                  <h3 className="mt-4 text-[16px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-black/60 dark:text-white/62">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#0071E3] dark:text-[#0A84FF]">
                  <span>进入查看</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
