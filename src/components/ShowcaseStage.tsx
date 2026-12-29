import React, { useEffect, useRef, useState } from 'react';
import { Check, Play, RotateCcw, ShieldCheck, XCircle } from 'lucide-react';
import {
  POLISH_PACKS,
  SHOWCASE_DIFFS,
  SHOWCASE_PROJECTS,
  type DiffFile,
  type InlineComment,
  type PolishPack,
} from '../data/codexWorkspaceData';
import { CodexComposer } from './CodexComposer';
import { DiffReviewPanel } from './DiffReviewPanel';
import { GlossaryTerm } from './GlossaryTerm';
import { SegmentedControl } from './SegmentedControl';

interface ShowcaseStageProps {
  activePackId: string;
  onSelectPack: (pack: PolishPack) => void;
  onNotify: (message: string, undoAction?: () => void) => void;
}

type StageTab = 'motion' | 'materials' | 'typography' | 'workflow';

const STAGE_TABS = [
  { id: 'motion', label: '01 · 现代微动效' },
  { id: 'materials', label: '02 · 通透层次感' },
  { id: 'typography', label: '03 · 舒服的中英排版' },
  { id: 'workflow', label: '04 · 复杂工具也能极简' },
] as const;

export function ShowcaseStage({ activePackId, onSelectPack, onNotify }: ShowcaseStageProps) {
  const [tab, setTab] = useState<StageTab>('motion');

  // Motion demo states
  const [movedRight, setMovedRight] = useState(false);
  const [speedPreset, setSpeedPreset] = useState<'micro' | 'overlay' | 'reveal'>('micro');
  const [pressCount, setPressCount] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [travelPx, setTravelPx] = useState(180);

  useEffect(() => {
    if (tab !== 'motion') return;
    const node = trackRef.current;
    if (!node) return;
    const updateTravel = () => {
      // Track padding is 4px each side (8px total), pill width is 96px (w-24)
      setTravelPx(Math.max(40, node.clientWidth - 96 - 8));
    };
    updateTravel();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateTravel);
    ro.observe(node);
    return () => ro.disconnect();
  }, [tab]);

  // Typography demo state
  const [typoMode, setTypoMode] = useState<'crafted' | 'raw'>('crafted');

  // Workflow demo states
  const [projectIdx, setProjectIdx] = useState(1);
  const [env, setEnv] = useState<'Local' | 'Worktree'>('Worktree');
  const [diffs, setDiffs] = useState<DiffFile[]>(SHOWCASE_DIFFS);
  const [comments, setComments] = useState<InlineComment[]>([]);
  const [committed, setCommitted] = useState(false);

  // Micro-controls specimen states
  const [autoSave, setAutoSave] = useState(true);
  const [strictGate, setStrictGate] = useState(true);
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable');
  const [blurLevel, setBlurLevel] = useState(20);

  const project = SHOWCASE_PROJECTS[projectIdx];

  const handleCycleProject = () => {
    const next = (projectIdx + 1) % SHOWCASE_PROJECTS.length;
    setProjectIdx(next);
    onNotify(`已切换示例项目：${SHOWCASE_PROJECTS[next]}`);
  };

  return (
    <div className="overflow-hidden rounded-[var(--cx-radius-canvas)] border border-[var(--cx-border)] bg-[var(--cx-canvas)] shadow-[var(--cx-canvas-shadow)]">
      {/* Stage Toolbar: Spring Segmented Control + Live 4-Pack Hot Swapper */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--cx-border)] bg-[var(--cx-tray)] px-4 py-2.5">
        <div className="flex items-center gap-3 min-w-0 max-w-full">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--cx-border-strong)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--cx-border-strong)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--cx-border-strong)]" />
          </div>

          <SegmentedControl
            options={STAGE_TABS}
            value={tab}
            onChange={setTab}
            ariaLabel="体验展台切换"
            size="sm"
          />
        </div>

        {/* Live 4-Pack Hot Swapper */}
        <div className="flex flex-wrap items-center gap-1">
          {POLISH_PACKS.map((pack) => {
            const active = pack.id === activePackId;
            return (
              <button
                key={pack.id}
                type="button"
                onClick={() => onSelectPack(pack)}
                className={`cx-pressable rounded-full px-2.5 py-1 text-[11.5px] whitespace-nowrap ${
                  active
                    ? 'bg-[var(--cx-action-bg)] font-medium text-[var(--cx-action-fg)]'
                    : 'text-[var(--cx-muted)] hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)]'
                }`}
              >
                {pack.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Body */}
      <div key={tab} className="cx-tab-enter p-5 sm:p-8 bg-[var(--cx-canvas)]">
        {/* ==================== TAB 1: HUMAN-EYE MOTION DEMO ==================== */}
        {tab === 'motion' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Spring vs Linear Race Track */}
            <div className="rounded-[14px] border border-[var(--cx-border)] bg-[var(--cx-tray)] p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-[15px] font-semibold text-[var(--cx-fg)]">
                    同屏感受：<GlossaryTerm id="spring-motion">弹簧缓动</GlossaryTerm> vs 传统匀速
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[var(--cx-muted)]">
                    同样是 420ms，人眼天生更喜欢“快速起步、柔和刹停”的物理减速节奏。
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMovedRight((v) => !v)}
                  className="cx-pressable inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--cx-action-bg)] px-4 text-[12.5px] font-medium text-[var(--cx-action-fg)] whitespace-nowrap"
                >
                  {movedRight ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.9} />
                      <span>复位重放</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" strokeWidth={1.9} />
                      <span>触发对比</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-3.5">
                {/* Track A: Apple Spring */}
                <div className="rounded-[11px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-medium text-[var(--cx-fg)]">
                      Cupertino 物理缓动（快起柔落）
                    </span>
                    <span className="cx-code text-[11px] text-[var(--cx-diff-add-fg)]">推荐</span>
                  </div>
                  <div ref={trackRef} className="relative h-10 rounded-full bg-[var(--cx-tray)] p-1 overflow-hidden">
                    <div
                      className="cx-demo-spring flex h-8 w-24 items-center justify-center rounded-full bg-[var(--cx-action-bg)] text-[11.5px] font-medium text-[var(--cx-action-fg)]"
                      style={{
                        transform: movedRight ? `translateX(${travelPx}px)` : 'translateX(0px)',
                      }}
                    >
                      Spring
                    </div>
                  </div>
                </div>

                {/* Track B: Mechanical Linear */}
                <div className="rounded-[11px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-medium text-[var(--cx-muted)]">
                      传统机械匀速（生硬撞停）
                    </span>
                    <span className="cx-code text-[11px] text-[var(--cx-subtle)]">linear</span>
                  </div>
                  <div className="relative h-10 rounded-full bg-[var(--cx-tray)] p-1 overflow-hidden">
                    <div
                      className="cx-demo-linear flex h-8 w-24 items-center justify-center rounded-full border border-[var(--cx-border-strong)] bg-[var(--cx-surface)] text-[11.5px] text-[var(--cx-muted)]"
                      style={{
                        transform: movedRight ? `translateX(${travelPx}px)` : 'translateX(0px)',
                      }}
                    >
                      Linear
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: 3-Tier Motion & Tactile Playground */}
            <div className="rounded-[14px] border border-[var(--cx-border)] bg-[var(--cx-tray)] p-5 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <h3 className="text-[15px] font-semibold text-[var(--cx-fg)]">
                  3 档时长分工，既顺手又不拖泥带水
                </h3>
                <p className="text-[12.5px] leading-[1.6] text-[var(--cx-muted)]">
                  所有动效均通过原生 GPU 合成实现，并默认内置 <GlossaryTerm id="a11y-fallback">无障碍降级</GlossaryTerm>——当系统开启“减弱动态效果”时自动归零。
                </p>

                <SegmentedControl
                  options={[
                    { id: 'micro', label: '微触感 · 160ms' },
                    { id: 'overlay', label: '浮层涌现 · 240ms' },
                    { id: 'reveal', label: '阅读揭示 · 380ms' },
                  ]}
                  value={speedPreset}
                  onChange={setSpeedPreset}
                  ariaLabel="动效层级说明"
                  size="sm"
                />

                <div
                  key={speedPreset}
                  className="cx-tab-enter rounded-[11px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] p-3.5 text-[13px] leading-[1.65] text-[var(--cx-muted)]"
                >
                  {speedPreset === 'micro' &&
                    '用于按键轻按回弹、分段滑块跟随和悬停状态。160ms 刚好在人脑“瞬间响应”的黄金窗口内，有质感却绝不粘滞。'}
                  {speedPreset === 'overlay' &&
                    '用于术语解析卡片、设置弹窗与顶部提示条。带轻微缩放（0.96 → 1）协同淡入，让眼睛自然聚焦到新出现的内容。'}
                  {speedPreset === 'reveal' &&
                    '用于页面滚动首次露面与内容面板切换。只移动极克制的 10–12px 且仅触发一次，绝不反复闪烁打扰阅读。'}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[var(--cx-border)]">
                <button
                  type="button"
                  onClick={() => setPressCount((c) => c + 1)}
                  className="cx-pressable inline-flex h-9 items-center gap-2 rounded-full border border-[var(--cx-border-strong)] bg-[var(--cx-canvas)] px-4 text-[12.5px] font-medium text-[var(--cx-fg)] hover:bg-[var(--cx-hover)]"
                >
                  <span>按一下感受微回弹</span>
                  <span className="cx-code rounded-full bg-[var(--cx-tray)] px-2 py-0.5 text-[11px] text-[var(--cx-muted)]">
                    {pressCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNotify('顶部 HUD 以 240ms 弹簧曲线轻盈浮出，不遮挡操作区')}
                  className="cx-pressable inline-flex h-9 items-center rounded-full border border-[var(--cx-border)] bg-[var(--cx-canvas)] px-4 text-[12.5px] text-[var(--cx-muted)] hover:text-[var(--cx-fg)]"
                >
                  弹出顶部 HUD 体验
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: TWO-LAYER MATERIAL DISCIPLINE ==================== */}
        {tab === 'materials' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-[14px] border border-[var(--cx-border)] bg-[var(--cx-tray)] p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--cx-fg)]">
                  <ShieldCheck className="h-4 w-4 text-[var(--cx-diff-add-fg)]" strokeWidth={1.85} />
                  <span>正确做法：严守 <GlossaryTerm id="two-layer">双层材质</GlossaryTerm> 分工</span>
                </div>
                <span className="cx-code rounded-full bg-[var(--cx-diff-add-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--cx-diff-add-fg)]">
                  推荐
                </span>
              </div>

              <div className="rounded-[12px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] p-4 space-y-3">
                <div className="cx-chrome-glass flex items-center justify-between rounded-[10px] border border-[var(--cx-border)] px-3.5 py-2 text-[12.5px]">
                  <span className="font-medium text-[var(--cx-fg)]">
                    顶部浮条 / 弹窗使用克制的 <GlossaryTerm id="liquid-glass">液态玻璃</GlossaryTerm>
                  </span>
                  <span className="cx-code text-[11px] text-[var(--cx-muted)]">浮层专用</span>
                </div>

                <div className="rounded-[10px] border border-[var(--cx-border)] bg-[var(--cx-surface)] p-4 space-y-1.5">
                  <div className="text-[13.5px] font-medium text-[var(--cx-fg)]">
                    正文、表格与数据卡片 100% 纯净不透明
                  </div>
                  <p className="text-[13px] leading-[1.65] text-[var(--cx-muted)]">
                    把通透感留给导航与弹层，把绝对清晰留给文字内容——既有高级轻盈感，看一整天也不累眼。
                  </p>
                </div>
              </div>

              <ul className="space-y-1.5 text-[12.5px] text-[var(--cx-muted)]">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--cx-diff-add-fg)]" strokeWidth={2} />
                  <span>主文字对比度稳定在 15:1 以上，远超无障碍阅读标准</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--cx-diff-add-fg)]" strokeWidth={2} />
                  <span>开启系统“降低透明度”时自动切换纯实色，不糊不花</span>
                </li>
              </ul>
            </div>

            <div className="rounded-[14px] border border-[var(--cx-border)] bg-[var(--cx-tray)] p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--cx-fg)]">
                  <XCircle className="h-4 w-4 text-[var(--cx-diff-del-fg)]" strokeWidth={1.85} />
                  <span>常见踩坑：每张卡片都糊一层毛玻璃</span>
                </div>
                <span className="cx-code rounded-full bg-[var(--cx-diff-del-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--cx-diff-del-fg)]">
                  体检拦截
                </span>
              </div>

              <div className="rounded-[12px] border border-[var(--cx-border)] bg-[var(--cx-elevated)] p-4 space-y-3">
                <div className="rounded-[10px] border border-dashed border-[var(--cx-diff-del-fg)] bg-[var(--cx-hover)] p-4 space-y-1.5">
                  <div className="text-[13.5px] font-medium text-[var(--cx-muted)]">
                    透出杂乱背景的正文卡片
                  </div>
                  <p className="text-[13px] leading-[1.65] text-[var(--cx-subtle)]">
                    很多“伪苹果风”界面习惯给所有卡片加半透明模糊，结果主次层级全部糊成一团，文字一滚过背景图就看不清。
                  </p>
                </div>

                <div className="rounded-[10px] border border-[var(--cx-border)] bg-[var(--cx-surface)] px-3.5 py-2 text-[12px] text-[var(--cx-diff-del-fg)]">
                  自动体检会直接拦住这种写法，把毛玻璃严格限制在真正浮起来的功能层。
                </div>
              </div>

              <ul className="space-y-1.5 text-[12.5px] text-[var(--cx-muted)]">
                <li className="flex items-center gap-2">
                  <XCircle className="h-3.5 w-3.5 shrink-0 text-[var(--cx-diff-del-fg)]" strokeWidth={1.8} />
                  <span>背景透底会破坏层次感，让页面显得脏、灰、难读</span>
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="h-3.5 w-3.5 shrink-0 text-[var(--cx-diff-del-fg)]" strokeWidth={1.8} />
                  <span>在普通屏幕与低性能设备上还容易引发卡顿和边缘锯齿</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: COMFORTABLE CJK + LATIN TYPOGRAPHY ==================== */}
        {tab === 'typography' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13.5px] text-[var(--cx-muted)]">
                一键切换对比：看 <GlossaryTerm id="reading-measure">最佳阅读行宽</GlossaryTerm>、平衡断行与 <GlossaryTerm id="tabular-nums">等宽数字</GlossaryTerm> 如何让同一段文字瞬间变得耐看、好读。
              </p>
              <SegmentedControl
                options={[
                  { id: 'crafted', label: '优化后的舒适中英排版' },
                  { id: 'raw', label: '未经排版的拥挤直出' },
                ]}
                value={typoMode}
                onChange={setTypoMode}
                ariaLabel="排版对比模式"
                size="sm"
              />
            </div>

            <div
              key={typoMode}
              className="cx-tab-enter grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-5 rounded-[14px] border border-[var(--cx-border)] bg-[var(--cx-tray)] p-5 sm:p-6"
            >
              {/* Reading Specimen */}
              <div className="rounded-[12px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] p-5">
                {typoMode === 'crafted' ? (
                  <div className="cx-prose space-y-3">
                    <div className="cx-code text-[11.5px] text-[var(--cx-accent)]">
                      15.5px 正文 · 1.72 行高 · 66ch 最佳行宽 · 平衡断行
                    </div>
                    <h4 className="cx-text-section text-[var(--cx-fg)]">
                      好排版几乎不会让你注意到它，但你会愿意多读三分钟
                    </h4>
                    <p className="cx-text-body text-[var(--cx-muted)]">
                      在中英文混排的现代界面里，字号太小会挤成黑块，行宽太宽会让视线回行时跳错行。把正文定在 15.5px 搭配 1.72 舒展行高，并限制每行在 35 个汉字上下，无论是在桌面大屏还是笔记本上，读起来都像翻阅一本印制精良的杂志。
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="text-[11px] text-[var(--cx-subtle)]">
                      12px 紧凑字号 · 1.25 紧行高 · 无行宽限制 · 缺乏呼吸
                    </div>
                    <h4 className="text-[14px] font-bold text-[var(--cx-fg)]">
                      未经优化的默认直出排版往往把文字挤在一起，第一眼就让人产生阅读压力
                    </h4>
                    <p className="text-[12px] leading-[1.3] text-[var(--cx-muted)]">
                      在中英文混排的现代界面里，字号太小会挤成黑块，行宽太宽会让视线回行时跳错行。把正文定在15.5px搭配1.72舒展行高，并限制每行在35个汉字上下，无论是在桌面大屏还是笔记本上，读起来都像翻阅一本印制精良的杂志。如果没有留出足够的段落呼吸与清晰字阶对比，用户扫一眼就会想立刻关闭页面。
                    </p>
                  </div>
                )}
              </div>

              {/* Numeric Alignment Specimen */}
              <div className="rounded-[12px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="text-[12.5px] font-semibold text-[var(--cx-fg)]">
                    数据列对齐对比（{typoMode === 'crafted' ? '等宽数字开启' : '普通比例数字'}）
                  </div>
                  <div className="divide-y divide-[var(--cx-border)] text-[13px]">
                    {[
                      ['主画布对比度', '16.83 : 1'],
                      ['辅助文字对比度', '05.07 : 1'],
                      ['按钮微触感时长', '160.0 ms'],
                      ['浮层弹簧时长', '240.0 ms'],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between py-2">
                        <span className="text-[var(--cx-muted)]">{k}</span>
                        <span
                          className={
                            typoMode === 'crafted'
                              ? 'cx-code font-medium text-[var(--cx-fg)]'
                              : 'font-normal text-[var(--cx-fg)]'
                          }
                        >
                          {v}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-[12px] text-[var(--cx-subtle)]">
                  {typoMode === 'crafted'
                    ? '小数点与竖列天然对齐，扫一眼就能比较大小。'
                    : '比例字体里 1 比 8 窄得多，多行数据容易参差不齐。'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: COMPLEX WORKFLOW & CRAFTED MICRO-CONTROLS ==================== */}
        {tab === 'workflow' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="text-[13.5px] text-[var(--cx-muted)]">
                彻底告别直角黑框原生下拉框：所有下拉菜单、开关、勾选、滑块与滚动条全部做过{' '}
                <GlossaryTerm id="native-chrome">原生控件接管</GlossaryTerm>，搭配{' '}
                <GlossaryTerm id="non-blocking-undo">零弹窗撤销</GlossaryTerm>，重度工具照样清爽高级。
              </div>
              <CodexComposer
                project={project}
                branch={env === 'Worktree' ? 'worktree/ui-refresh' : 'main'}
                env={env}
                onCycleProject={handleCycleProject}
                onChangeEnv={setEnv}
                onSend={(text, meta) => {
                  onNotify(`已模拟派发至 ${project}（${meta.model} · ${meta.approval}）：${text.slice(0, 18)}`);
                }}
              />
            </div>

            {/* Crafted Micro-Controls Bar (Switch / Checkbox / Radio / Range) */}
            <div className="rounded-[12px] border border-[var(--cx-border)] bg-[var(--cx-tray)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--cx-border)]">
                <span className="text-[12.5px] font-semibold text-[var(--cx-fg)]">
                  小众原生控件全覆盖标本（直接收录于 templates/controls.css）
                </span>
                <span className="cx-code text-[11px] text-[var(--cx-subtle)]">
                  Switch · Checkbox · Radio · Range · Scrollbar
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[12.5px]">
                <label className="flex items-center justify-between gap-2 rounded-[9px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] px-3 py-2 cursor-pointer">
                  <span className="text-[var(--cx-fg)]">自动保存草稿</span>
                  <input
                    type="checkbox"
                    role="switch"
                    checked={autoSave}
                    onChange={(e) => setAutoSave(e.target.checked)}
                    className="cx-switch"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 rounded-[9px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] px-3 py-2 cursor-pointer">
                  <span className="text-[var(--cx-fg)]">严格拦截裸 select</span>
                  <input
                    type="checkbox"
                    checked={strictGate}
                    onChange={(e) => setStrictGate(e.target.checked)}
                    className="cx-checkbox"
                  />
                </label>

                <div className="flex items-center justify-between gap-3 rounded-[9px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] px-3 py-2">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer text-[var(--cx-fg)]">
                    <input
                      type="radio"
                      name="cx-density"
                      checked={density === 'comfortable'}
                      onChange={() => setDensity('comfortable')}
                      className="cx-radio"
                    />
                    <span>舒展</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer text-[var(--cx-fg)]">
                    <input
                      type="radio"
                      name="cx-density"
                      checked={density === 'compact'}
                      onChange={() => setDensity('compact')}
                      className="cx-radio"
                    />
                    <span>紧凑</span>
                  </label>
                </div>

                <div className="flex items-center gap-2.5 rounded-[9px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] px-3 py-2">
                  <span className="shrink-0 text-[var(--cx-muted)]">模糊</span>
                  <input
                    type="range"
                    min={8}
                    max={32}
                    value={blurLevel}
                    onChange={(e) => setBlurLevel(Number(e.target.value))}
                    aria-label="浮层模糊半径演示"
                    className="cx-range"
                  />
                  <span className="cx-code w-9 shrink-0 text-right text-[11.5px] text-[var(--cx-fg)]">
                    {blurLevel}px
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 border-t border-[var(--cx-border)] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[var(--cx-muted)]">
                <span>下方审阅区支持悬停行首添加批注，点击「丢弃」可体验顶部 HUD 一键反悔：</span>
                {diffs.length === 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setDiffs(SHOWCASE_DIFFS);
                      setCommitted(false);
                    }}
                    className="cx-code font-medium text-[var(--cx-accent)] underline underline-offset-2"
                  >
                    恢复演示变更
                  </button>
                )}
              </div>
              <DiffReviewPanel
                diffs={diffs}
                comments={comments}
                committed={committed}
                onAddComment={(file, lineNo, text) => {
                  setComments((prev) => [...prev, { id: `${Date.now()}`, file, lineNo, text }]);
                  onNotify(`已在 ${file}:${lineNo} 添加批注`);
                }}
                onDiscard={() => {
                  const snapshot = diffs;
                  setDiffs([]);
                  onNotify('已丢弃演示变更（零确认弹窗）', () => setDiffs(snapshot));
                }}
                onCommit={() => {
                  setCommitted(true);
                  onNotify('演示变更已提交');
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
