import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  BarChart3,
  BookOpen,
  Check,
  Copy,
  Download,
  Globe,
  LayoutGrid,
  Moon,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Terminal,
} from 'lucide-react';
import {
  CRAFT_COMMANDS,
  POLISH_PACKS,
  type PolishPack,
} from './data/codexWorkspaceData';
import { SKILL_FILES, buildCombinedSkillMarkdown } from './data/skillFiles';
import { copyToClipboard } from './utils/clipboard';
import { createZipBlob, triggerFileDownload } from './utils/zipBuilder';
import {
  SAMPLE_BAD_CODE,
  SAMPLE_FUSION_CODE,
  auditSourceText,
  evaluateThemeContrast,
} from './utils/uiAuditor';
import { ShowcaseStage } from './components/ShowcaseStage';
import { SettingsModal } from './components/SettingsModal';
import { MarkdownRenderer } from './components/MarkdownRenderer';
import { GlossaryTerm } from './components/GlossaryTerm';
import { SegmentedControl } from './components/SegmentedControl';
import { Reveal } from './components/Reveal';

type ThemeMode = 'light' | 'dark' | 'oled';
type LibraryFilter = 'all' | 'root' | 'reference' | 'templates' | 'scripts';

interface ToastState {
  message: string;
  undoAction?: () => void;
}

const OVERRIDE_KEYS = [
  '--cx-canvas-inset',
  '--cx-radius-canvas',
  '--cx-radius-control',
  '--cx-radius-composer',
  '--cx-canvas-shadow',
  '--cx-glass-blur',
];

const PROJECT_ARCHETYPES = [
  {
    icon: LayoutGrid,
    tag: '场景 01',
    title: '效率工具与 AI 工作台',
    desc: '柔和无界侧栏衬托纯净圆角画布，配双层输入底座与可折叠审阅区，高密度操作也能保持呼吸感。',
    route: '01-fusion-philosophy + 02-dual-composer',
  },
  {
    icon: Globe,
    tag: '场景 02',
    title: '产品官网与展示页',
    desc: '克制置顶微玻璃导航、高留白平衡标题与可上手交互展台，自然讲清产品价值，拒绝油腻营销腔。',
    route: '01-fusion-philosophy + 08-motion-typography',
  },
  {
    icon: BarChart3,
    tag: '场景 03',
    title: '数据看板与后台管理',
    desc: '实色高对比指标卡、竖列天然对齐的等宽数字与零弹窗撤销反馈，长时间盯盘看表不费眼。',
    route: '03-diff-review + 08-motion-typography',
  },
  {
    icon: BookOpen,
    tag: '场景 04',
    title: '阅读文档与表单设置',
    desc: '限制 66ch 最佳阅读行宽、舒适点击热区与渐进式虚线术语解释，让长文与配置页都显得友好从容。',
    route: '04-apple-materials + 08-motion-typography',
  },
] as const;

const WORKFLOW_STAGES = [
  {
    step: '01',
    title: '定地基',
    plain: '先选定项目类型，直接拷入色彩、动效、排版三件套基础样式，并把明暗对比度一次算达标。',
    commands: ['/craft init'],
  },
  {
    step: '02',
    title: '搭结构',
    plain: '建立悬浮实色画布与窄屏自适应，顺手补齐加载骨架、空状态、报错与超长文字防撑爆。',
    commands: ['/craft layout', '/craft diff'],
  },
  {
    step: '03',
    title: '调手感',
    plain: '接入 3 层人眼弹簧动效、弹性滑块、虚线术语弹窗与 4 套可热插拔皮肤，让交互顺手高级。',
    commands: ['/craft composer', '/craft pack'],
  },
  {
    step: '04',
    title: '过体检',
    plain: '启动双人格设计审阅，再跑两道零依赖脚本核验 33 组对比度与 12 条防踩坑红线，全绿交付。',
    commands: ['/craft review', '/craft audit'],
  },
] as const;

function BrandGlyph() {
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" fill="none" aria-hidden="true">
      <rect width="28" height="28" rx="8" fill="var(--cx-action-bg)" />
      <rect x="6" y="7" width="5" height="14" rx="1.8" fill="var(--cx-action-fg)" fillOpacity="0.38" />
      <rect x="13" y="7" width="9" height="14" rx="2.2" fill="var(--cx-action-fg)" />
    </svg>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem('cx-theme');
      if (saved === 'light' || saved === 'dark' || saved === 'oled') return saved;
    } catch {
      // Ignore storage access errors in restricted sandboxes
    }
    return 'light';
  });
  const [activePackId, setActivePackId] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem('cx-pack');
      if (saved && POLISH_PACKS.some((p) => p.id === saved)) return saved;
    } catch {
      // Ignore storage access errors
    }
    return POLISH_PACKS[0].id;
  });
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [selectedCmdId, setSelectedCmdId] = useState<string>(CRAFT_COMMANDS[0].id);
  const [libraryFilter, setLibraryFilter] = useState<LibraryFilter>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILL_FILES[0].id);
  const [auditCode, setAuditCode] = useState<string>(SAMPLE_BAD_CODE);
  const [contrastTab, setContrastTab] = useState<ThemeMode>('light');

  const [copiedInstall, setCopiedInstall] = useState(false);
  const [copiedDoc, setCopiedDoc] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<number | null>(null);

  const activePack = useMemo(
    () => POLISH_PACKS.find((p) => p.id === activePackId) ?? POLISH_PACKS[0],
    [activePackId]
  );
  const selectedCmd = useMemo(
    () => CRAFT_COMMANDS.find((c) => c.id === selectedCmdId) ?? CRAFT_COMMANDS[0],
    [selectedCmdId]
  );

  const filteredSkills = useMemo(() => {
    if (libraryFilter === 'all') return SKILL_FILES;
    if (libraryFilter === 'root') {
      return SKILL_FILES.filter((f) => f.folder === 'root' || f.folder === 'commands');
    }
    return SKILL_FILES.filter((f) => f.folder === libraryFilter);
  }, [libraryFilter]);

  const selectedSkill = useMemo(
    () => filteredSkills.find((f) => f.id === selectedSkillId) ?? filteredSkills[0] ?? SKILL_FILES[0],
    [filteredSkills, selectedSkillId]
  );

  const auditResult = useMemo(() => auditSourceText(auditCode), [auditCode]);
  const contrastRows = useMemo(() => evaluateThemeContrast(contrastTab), [contrastTab]);

  const showToast = useCallback((message: string, undoAction?: () => void) => {
    setToast({ message, undoAction });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), undoAction ? 4500 : 2500);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-cx-theme', theme);
    try {
      window.localStorage.setItem('cx-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-cx-pack', activePack.id);
    try {
      window.localStorage.setItem('cx-pack', activePack.id);
    } catch {
      // Ignore storage errors
    }
    for (const key of OVERRIDE_KEYS) {
      root.style.removeProperty(key);
    }
    for (const [k, v] of Object.entries(activePack.overrides)) {
      root.style.setProperty(k, v);
    }
  }, [activePack]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === ',') {
        e.preventDefault();
        setSettingsOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectPack = (pack: PolishPack) => {
    setActivePackId(pack.id);
    if (pack.recommendedTheme) {
      setTheme(pack.recommendedTheme);
    }
    showToast(`已切换风格预设：${pack.name}`);
  };

  const handleDownloadZip = () => {
    const entries = [
      ...SKILL_FILES.map((file) => ({
        path: `cupertino-craft/${file.path}`,
        content: file.content,
      })),
      {
        path: 'cupertino-craft/ALL-IN-ONE-PROMPT.md',
        content: buildCombinedSkillMarkdown(),
      },
    ];
    const blob = createZipBlob(entries);
    triggerFileDownload(blob, 'cupertino-craft-v5.1-skill.zip');
    showToast(`已打包下载 cupertino-craft-v5.1-skill.zip（共 ${entries.length} 份文件）`);
  };

  const handleCopyInstall = async () => {
    await copyToClipboard('npx skills add <owner>/cupertino-craft');
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 1800);
    showToast('已复制安装命令');
  };

  const handleCopySkillFile = async () => {
    await copyToClipboard(selectedSkill.content);
    setCopiedDoc(true);
    setTimeout(() => setCopiedDoc(false), 1800);
    showToast(`已复制 cupertino-craft/${selectedSkill.path}`);
  };

  const handleImportTheme = (raw: string) => {
    if (!raw.startsWith('codex-theme-v1:')) {
      showToast('格式错误：主题字符串须以 codex-theme-v1: 开头');
      return;
    }
    try {
      const parsed = JSON.parse(raw.slice('codex-theme-v1:'.length));
      const base = parsed?.theme?.base;
      if (base === 'oled') setTheme('oled');
      else if (base === 'dark') setTheme('dark');
      else setTheme('light');
      showToast(`已导入主题：${parsed?.codeThemeId ?? 'custom'}`);
    } catch {
      showToast('JSON 解析失败，请检查载荷格式');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--cx-bg)] text-[var(--cx-fg)]">
      {/* ==================== STICKY FUNCTIONAL CHROME NAVBAR ==================== */}
      <header className="cx-chrome-glass sticky top-0 z-40 border-b border-[var(--cx-border)]">
        <div className="mx-auto flex h-[56px] max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[14.5px] font-semibold tracking-[-0.02em] text-[var(--cx-fg)]"
          >
            <BrandGlyph />
            <span>Cupertino Craft</span>
            <span className="cx-code hidden sm:inline-flex rounded-full border border-[var(--cx-border)] bg-[var(--cx-tray)] px-2 py-0.5 text-[11px] font-medium text-[var(--cx-muted)]">
              v5.1
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1 text-[13px] text-[var(--cx-muted)]">
            {[
              { href: '#showcase', label: '手感体验' },
              { href: '#archetypes', label: '适用场景' },
              { href: '#workflow', label: '四步上手' },
              { href: '#checkup', label: '自动体检' },
              { href: '#library', label: '工具箱' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="cx-pressable whitespace-nowrap rounded-full px-3 py-1.5 hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : t === 'dark' ? 'oled' : 'light'))}
              title="切换浅色 / 深色 / OLED"
              aria-label="切换明暗主题"
              className="cx-pressable flex h-8 w-8 items-center justify-center rounded-full border border-[var(--cx-border)] bg-[var(--cx-surface)] text-[var(--cx-muted)] hover:text-[var(--cx-fg)]"
            >
              {theme === 'light' ? (
                <Sun className="h-3.5 w-3.5" strokeWidth={1.8} />
              ) : (
                <Moon className="h-3.5 w-3.5" strokeWidth={1.8} />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="切换热插拔皮肤"
              className="cx-pressable inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--cx-border)] bg-[var(--cx-surface)] px-2.5 sm:px-3 text-[12px] font-medium text-[var(--cx-muted)] hover:text-[var(--cx-fg)] whitespace-nowrap"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">{activePack.shortName}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadZip}
              className="cx-pressable inline-flex h-8 items-center gap-1.5 rounded-full bg-[var(--cx-action-bg)] px-3.5 text-[12px] font-medium text-[var(--cx-action-fg)] hover:opacity-90 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.9} />
              <span>
                下载<span className="hidden sm:inline"> Skill</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1120px] px-5 sm:px-8">
        {/* ==================== HERO: PLAIN, MODERN & INTERACTIVE ==================== */}
        <section className="pt-16 pb-12 sm:pt-24 sm:pb-16 text-center">
          <Reveal immediate>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--cx-border)] bg-[var(--cx-surface)] px-3.5 py-1 text-[12.5px] text-[var(--cx-muted)] shadow-[var(--cx-canvas-shadow)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--cx-accent)]" />
              <span>Codex × Apple 通用前端设计基底 · 带虚线的名词都可点开看白话解释</span>
            </div>

            <h1 className="cx-text-display mx-auto mt-6 max-w-[820px] text-[var(--cx-fg)]">
              让每一个新项目，
              <br />
              生来就清晰、顺手、耐看。
            </h1>

            <p className="cx-text-body cx-prose mx-auto mt-5 text-[var(--cx-muted)]">
              一套可以直接拿来起新项目的开源前端设计 Skill。把清晰的{' '}
              <GlossaryTerm id="two-layer">双层材质</GlossaryTerm>、贴合人眼习惯的{' '}
              <GlossaryTerm id="spring-motion">弹簧缓动</GlossaryTerm>、耐看的中英排版，以及上线前的{' '}
              <GlossaryTerm id="contrast-gate">对比度达标</GlossaryTerm> 自动体检打包成即用地基，告别千篇一律的模板味。
            </p>

            {/* Primary Actions + Copyable CLI */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#showcase"
                className="cx-pressable inline-flex h-10 items-center gap-2 rounded-full bg-[var(--cx-action-bg)] px-5 text-[13.5px] font-medium text-[var(--cx-action-fg)] hover:opacity-90"
              >
                <span>先玩一下手感</span>
                <ArrowDown className="h-4 w-4" strokeWidth={1.9} />
              </a>

              <button
                type="button"
                onClick={handleDownloadZip}
                className="cx-pressable inline-flex h-10 items-center gap-2 rounded-full border border-[var(--cx-border-strong)] bg-[var(--cx-surface)] px-5 text-[13.5px] font-medium text-[var(--cx-fg)] hover:bg-[var(--cx-hover)]"
              >
                <Download className="h-4 w-4" strokeWidth={1.8} />
                <span>下载完整包 (.zip)</span>
              </button>

              <button
                type="button"
                onClick={handleCopyInstall}
                className="cx-pressable inline-flex h-10 items-center gap-2.5 rounded-full border border-[var(--cx-border)] bg-[var(--cx-tray)] px-4 cx-code text-[12px] text-[var(--cx-muted)] hover:border-[var(--cx-border-strong)] hover:text-[var(--cx-fg)]"
              >
                <Terminal className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                <span>npx skills add &lt;owner&gt;/cupertino-craft</span>
                {copiedInstall ? (
                  <Check className="h-3.5 w-3.5 text-[var(--cx-diff-add-fg)]" strokeWidth={2} />
                ) : (
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                )}
              </button>
            </div>
          </Reveal>

          {/* 4 Plain-Language Measured Highlights */}
          <div className="mx-auto mt-12 grid max-w-[880px] grid-cols-2 sm:grid-cols-4 gap-3.5">
            {[
              { value: '4 类场景', label: '工具 / 官网 / 看板 / 阅读通用' },
              { value: '33 / 33', label: '浅色·深色·OLED 全绿达标' },
              { value: '4 件地基', label: '色彩·动效·排版·控件即拿即用' },
              { value: '0 依赖', label: '不绑死框架，开箱即用' },
            ].map((stat, idx) => (
              <Reveal key={stat.label} delayMs={idx * 50} immediate>
                <div className="cx-card-lift rounded-[14px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] px-4 py-4 text-left shadow-[var(--cx-canvas-shadow)]">
                  <div className="cx-code text-[18px] font-semibold tracking-[-0.02em] text-[var(--cx-fg)]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[12.5px] text-[var(--cx-muted)]">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ==================== SECTION 1: 4-TAB INTERACTIVE FEEL STAGE ==================== */}
        <section id="showcase" className="pb-20 sm:pb-28 scroll-mt-20">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="cx-code text-[12px] font-medium text-[var(--cx-subtle)]">
                  01 / 交互手感体验馆
                </div>
                <h2 className="cx-text-title mt-1 text-[var(--cx-fg)]">
                  好不好用，亲手点两下就知道
                </h2>
              </div>
              <p className="max-w-[440px] text-[13.5px] leading-[1.6] text-[var(--cx-muted)]">
                点右上角 4 套 <GlossaryTerm id="hot-swap-pack">热插拔皮肤</GlossaryTerm>，整个网站与下方组件会瞬间切换气质，排版与可读性纹丝不动。
              </p>
            </div>

            <ShowcaseStage
              activePackId={activePackId}
              onSelectPack={handleSelectPack}
              onNotify={showToast}
            />
          </Reveal>
        </section>

        {/* ==================== SECTION 2: 4 UNIVERSAL ARCHETYPES & ROBUSTNESS ==================== */}
        <section id="archetypes" className="pb-20 sm:pb-28 scroll-mt-20">
          <Reveal>
            <div className="mb-8 max-w-[680px]">
              <div className="cx-code text-[12px] font-medium text-[var(--cx-subtle)]">
                02 / 一套基底，适配各种新项目
              </div>
              <h2 className="cx-text-title mt-1 text-[var(--cx-fg)]">
                不只是某一种页面，而是通用、稳固的起步底座
              </h2>
              <p className="cx-text-body mt-2.5 text-[var(--cx-muted)]">
                以后起新项目时，不用每次重新纠结配色、动效曲线或字体大小——先挑对应的页面类型，再把内置的{' '}
                <GlossaryTerm id="robustness">界面鲁棒性</GlossaryTerm> 防线一起带上，从小屏幕到大显示器都稳稳在线。
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PROJECT_ARCHETYPES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 60}>
                  <div className="cx-card-lift h-full rounded-[var(--cx-radius-canvas)] border border-[var(--cx-border)] bg-[var(--cx-canvas)] p-6 shadow-[var(--cx-canvas-shadow)] flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--cx-border)] bg-[var(--cx-tray)] text-[var(--cx-fg)]">
                          <Icon className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                        <span className="cx-code text-[11.5px] text-[var(--cx-subtle)]">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="cx-text-section text-[var(--cx-fg)]">{item.title}</h3>
                      <p className="text-[14px] leading-[1.68] text-[var(--cx-muted)]">
                        {item.desc}
                      </p>
                    </div>
                    <div className="border-t border-[var(--cx-border)] pt-3 cx-code text-[11.5px] text-[var(--cx-subtle)]">
                      推荐手册：{item.route}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* 6 Built-In Robustness Guards Strip */}
          <Reveal delayMs={120}>
            <div className="mt-5 rounded-[var(--cx-radius-canvas)] border border-[var(--cx-border)] bg-[var(--cx-canvas)] p-5 sm:p-6 shadow-[var(--cx-canvas-shadow)]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--cx-border)]">
                <div className="text-[14.5px] font-semibold text-[var(--cx-fg)]">
                  默认内建 6 道真实边界防线（不再只是理想数据下的花瓶）
                </div>
                <span className="text-[12px] text-[var(--cx-subtle)]">
                  收录于手册 08 · 鲁棒性铁律
                </span>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-[13px]">
                {[
                  ['加载不跳动', '用柔和骨架占位，拒绝画面上下乱蹦'],
                  ['空状态不发懵', '居中简洁引导 + 一个清晰行动入口'],
                  ['长字不撑爆', '自动截断与防折行，名字再长也不错位'],
                  ['弹层不裁边', '自动感知屏幕边缘，永远完整显示'],
                  ['手滑能反悔', '零打断弹窗，顶部 HUD 支持秒级撤销'],
                  ['系统全适配', '浅色、深色、OLED 与无障碍降级全覆盖'],
                ].map(([title, note]) => (
                  <div
                    key={title}
                    className="rounded-[10px] border border-[var(--cx-border)] bg-[var(--cx-tray)] px-3.5 py-2.5"
                  >
                    <div className="font-medium text-[var(--cx-fg)]">{title}</div>
                    <div className="mt-0.5 text-[12px] text-[var(--cx-muted)]">{note}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ==================== SECTION 3: 4 PLAIN STAGES + /CRAFT DETAILS ==================== */}
        <section id="workflow" className="pb-20 sm:pb-28 scroll-mt-20">
          <Reveal>
            <div className="mb-8 max-w-[680px]">
              <div className="cx-code text-[12px] font-medium text-[var(--cx-subtle)]">
                03 / 四步起一个高水准新项目
              </div>
              <h2 className="cx-text-title mt-1 text-[var(--cx-fg)]">
                从零搭出精致基底，只需跟着四步走
              </h2>
              <p className="cx-text-body mt-2.5 text-[var(--cx-muted)]">
                每一步都配好了对应的 AI 指令与可拷贝的 <GlossaryTerm id="semantic-tokens">语义变量</GlossaryTerm> 地基，最后一步还会启动{' '}
                <GlossaryTerm id="dual-persona">双人格评审</GlossaryTerm> 帮你把关。
              </p>
            </div>

            {/* 4 Plain Stage Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {WORKFLOW_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-[14px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] p-5 shadow-[var(--cx-canvas-shadow)] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span className="cx-code text-[12px] font-semibold text-[var(--cx-accent)]">
                      STEP {stage.step}
                    </span>
                    <h3 className="text-[16px] font-semibold text-[var(--cx-fg)]">{stage.title}</h3>
                    <p className="text-[13px] leading-[1.62] text-[var(--cx-muted)]">
                      {stage.plain}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {stage.commands.map((cmd) => (
                      <span
                        key={cmd}
                        className="cx-code rounded-full border border-[var(--cx-border)] bg-[var(--cx-tray)] px-2.5 py-0.5 text-[11px] text-[var(--cx-muted)]"
                      >
                        {cmd}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Expandable Command Reference Box */}
            <div className="grid grid-cols-1 lg:grid-cols-[276px_1fr] overflow-hidden rounded-[var(--cx-radius-canvas)] border border-[var(--cx-border)] bg-[var(--cx-canvas)] shadow-[var(--cx-canvas-shadow)]">
              <div className="border-b lg:border-b-0 lg:border-r border-[var(--cx-border)] bg-[var(--cx-tray)] p-3 space-y-1">
                {CRAFT_COMMANDS.map((item) => {
                  const active = item.id === selectedCmd.id;
                  const badgeClass =
                    item.mode === '评审'
                      ? 'text-[var(--cx-accent)]'
                      : item.mode === '门禁'
                        ? 'text-[var(--cx-diff-add-fg)]'
                        : 'text-[var(--cx-subtle)]';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedCmdId(item.id)}
                      className={`cx-pressable flex w-full items-center justify-between gap-2 rounded-[9px] px-3 py-2 text-left ${
                        active
                          ? 'bg-[var(--cx-canvas)] shadow-[var(--cx-canvas-shadow)]'
                          : 'hover:bg-[var(--cx-hover)]'
                      }`}
                    >
                      <span className="cx-code text-[12.5px] font-semibold text-[var(--cx-fg)]">
                        {item.command}
                      </span>
                      <span className={`text-[11px] font-medium ${badgeClass}`}>{item.mode}</span>
                    </button>
                  );
                })}
              </div>

              <div key={selectedCmd.id} className="cx-tab-enter p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--cx-border)] pb-4">
                  <div>
                    <div className="cx-code text-[12px] text-[var(--cx-subtle)]">
                      {selectedCmd.command} · 兼容旧别名 {selectedCmd.alias}
                    </div>
                    <h3 className="mt-1 text-[18px] font-semibold text-[var(--cx-fg)]">
                      {selectedCmd.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-[var(--cx-border)] bg-[var(--cx-tray)] px-3 py-1 text-[12px] font-medium text-[var(--cx-fg)]">
                    {selectedCmd.mode}阶段
                  </span>
                </div>

                <p className="text-[14px] leading-[1.7] text-[var(--cx-muted)]">
                  {selectedCmd.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-[11px] border border-[var(--cx-border)] bg-[var(--cx-tray)] p-4 space-y-1.5">
                    <div className="text-[12px] font-semibold text-[var(--cx-fg)]">
                      这一步会交付什么
                    </div>
                    <ul className="space-y-1.5 text-[12.5px] text-[var(--cx-muted)]">
                      {selectedCmd.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--cx-diff-add-fg)]" strokeWidth={2} />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[11px] border border-[var(--cx-border)] bg-[var(--cx-tray)] p-4 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="text-[12px] font-semibold text-[var(--cx-fg)]">
                        按需查阅手册
                      </div>
                      {selectedCmd.references.map((refPath) => (
                        <div key={refPath} className="cx-code text-[11.5px] text-[var(--cx-muted)]">
                          {refPath}
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await copyToClipboard(selectedCmd.cliHint);
                        showToast(`已复制：${selectedCmd.cliHint}`);
                      }}
                      className="cx-pressable inline-flex items-center justify-between gap-2 rounded-[8px] border border-[var(--cx-border)] bg-[var(--cx-canvas)] px-3 py-2 cx-code text-[11.5px] text-[var(--cx-fg)]"
                    >
                      <span className="truncate">$ {selectedCmd.cliHint}</span>
                      <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--cx-muted)]" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ==================== SECTION 4: PRE-SHIP AUTOMATIC CHECKUP ==================== */}
        <section id="checkup" className="pb-20 sm:pb-28 scroll-mt-20">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-[660px]">
                <div className="cx-code text-[12px] font-medium text-[var(--cx-subtle)]">
                  04 / 上线前自动防踩坑体检
                </div>
                <h2 className="cx-text-title mt-1 text-[var(--cx-fg)]">
                  不用凭感觉猜“好不好看”，机器帮你把底线全算清
                </h2>
                <p className="cx-text-body mt-2 text-[var(--cx-muted)]">
                  内置两份零依赖体检脚本：一边抓出乱用渐变、糊毛玻璃、阻塞弹窗和漏写{' '}
                  <GlossaryTerm id="a11y-fallback">无障碍降级</GlossaryTerm> 的坏写法，一边实算全部 33 组配色确保{' '}
                  <GlossaryTerm id="contrast-gate">对比度达标</GlossaryTerm>。
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAuditCode(SAMPLE_BAD_CODE)}
                  className="cx-pressable rounded-full border border-[var(--cx-border)] bg-[var(--cx-surface)] px-3.5 py-1.5 text-[12.5px] text-[var(--cx-muted)] hover:text-[var(--cx-fg)]"
                >
                  试试“踩坑代码”
                </button>
                <button
                  type="button"
                  onClick={() => setAuditCode(SAMPLE_FUSION_CODE)}
                  className="cx-pressable rounded-full bg-[var(--cx-action-bg)] px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--cx-action-fg)]"
                >
                  试试“规范代码”
                </button>
              </div>
            </div>

            <div className="space-y-5">
              {/* Live Code Checkup */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="overflow-hidden rounded-[var(--cx-radius-canvas)] border border-[var(--cx-border)] bg-[var(--cx-canvas)] shadow-[var(--cx-canvas-shadow)] flex flex-col">
                  <div className="flex items-center justify-between border-b border-[var(--cx-border)] bg-[var(--cx-tray)] px-4 py-2.5 text-[12.5px] text-[var(--cx-muted)]">
                    <span>粘贴任意前端代码，实时捉虫</span>
                    <span className="cx-code text-[11.5px]">13 条自动红线</span>
                  </div>
                  <textarea
                    value={auditCode}
                    onChange={(e) => setAuditCode(e.target.value)}
                    spellCheck={false}
                    aria-label="待体检前端代码"
                    className="h-[280px] w-full resize-none bg-[var(--cx-canvas)] p-4 cx-code text-[12px] leading-[1.65] text-[var(--cx-fg)] focus:outline-none"
                  />
                </div>

                <div className="overflow-hidden rounded-[var(--cx-radius-canvas)] border border-[var(--cx-border)] bg-[var(--cx-canvas)] shadow-[var(--cx-canvas-shadow)] flex flex-col h-[326px]">
                  <div className="flex items-center justify-between border-b border-[var(--cx-border)] bg-[var(--cx-tray)] px-4 py-2.5 cx-code text-[12px]">
                    <span
                      className={
                        auditResult.passed
                          ? 'font-semibold text-[var(--cx-diff-add-fg)]'
                          : 'font-semibold text-[var(--cx-diff-del-fg)]'
                      }
                    >
                      {auditResult.passed ? '体检通过' : '发现隐患'} · 健康分 {auditResult.score}/100
                    </span>
                    <span className="text-[var(--cx-muted)]">
                      严重 {auditResult.p0} · 警告 {auditResult.p1} · 建议 {auditResult.p2}
                    </span>
                  </div>
                  <div className="flex-1 overflow-y-auto cx-scroll divide-y divide-[var(--cx-border)] p-4">
                    {auditResult.findings.length === 0 ? (
                      <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                        <ShieldCheck className="h-7 w-7 text-[var(--cx-diff-add-fg)]" strokeWidth={1.7} />
                        <div className="text-[14px] font-medium text-[var(--cx-fg)]">
                          0 隐患！完全符合现代清晰度、动效与无障碍底线
                        </div>
                      </div>
                    ) : (
                      auditResult.findings.map((f, idx) => (
                        <div key={idx} className="py-2.5 first:pt-0 space-y-1">
                          <div className="flex items-center gap-2 cx-code text-[11.5px]">
                            <span
                              className={
                                f.severity === 'P0'
                                  ? 'font-semibold text-[var(--cx-diff-del-fg)]'
                                  : 'font-semibold text-[var(--cx-warn)]'
                              }
                            >
                              [{f.severity} {f.code}]
                            </span>
                            <span className="text-[var(--cx-subtle)]">第 {f.line} 行</span>
                          </div>
                          <div className="text-[13px] font-medium text-[var(--cx-fg)]">{f.title}</div>
                          <div className="text-[12px] text-[var(--cx-muted)]">怎么改：{f.fix}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* WCAG 2.1 Visual Contrast Report */}
              <div className="overflow-hidden rounded-[var(--cx-radius-canvas)] border border-[var(--cx-border)] bg-[var(--cx-canvas)] shadow-[var(--cx-canvas-shadow)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--cx-border)] bg-[var(--cx-tray)] px-5 py-3">
                  <div>
                    <div className="text-[13.5px] font-semibold text-[var(--cx-fg)]">
                      每一组文字与背景的清晰度实算表
                    </div>
                    <div className="text-[12px] text-[var(--cx-muted)]">
                      浅色、深色、OLED 三套模式全部实测通过，拒绝“灰蒙蒙看不清”。
                    </div>
                  </div>
                  <SegmentedControl
                    options={[
                      { id: 'light', label: '浅色 Light' },
                      { id: 'dark', label: '深色 Dark' },
                      { id: 'oled', label: 'OLED 纯黑' },
                    ]}
                    value={contrastTab}
                    onChange={setContrastTab}
                    ariaLabel="切换对比度主题"
                    size="sm"
                  />
                </div>

                <div
                  key={contrastTab}
                  className="cx-tab-enter grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--cx-border)]"
                >
                  {[0, 3, 6].map((start) => (
                    <div key={start} className="divide-y divide-[var(--cx-border)]">
                      {contrastRows.slice(start, start + 3).map((row) => (
                        <div key={row.label} className="flex items-center justify-between gap-3 px-4 py-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="inline-flex h-7 w-10 shrink-0 items-center justify-center rounded-[7px] border border-[var(--cx-border)] text-[11px] font-semibold"
                              style={{ backgroundColor: row.bgHex, color: row.fgHex }}
                            >
                              Aa
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-[12.5px] font-medium text-[var(--cx-fg)]">
                                {row.label}
                              </div>
                              <div className="cx-code truncate text-[10.5px] text-[var(--cx-subtle)]">
                                {row.fgHex} / {row.bgHex}
                              </div>
                            </div>
                          </div>
                          <div className="text-right shrink-0 cx-code">
                            <div className="text-[12.5px] font-semibold text-[var(--cx-fg)]">
                              {row.ratio.toFixed(2)}:1
                            </div>
                            <div className="text-[10.5px] font-semibold text-[var(--cx-diff-add-fg)]">
                              达标 ≥ {row.min}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ==================== SECTION 5: SKILL TOOLBOX ARCHIVE ==================== */}
        <section id="library" className="pb-20 sm:pb-24 scroll-mt-20">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-[660px]">
                <div className="cx-code text-[12px] font-medium text-[var(--cx-subtle)]">
                  05 / 开箱即用的完整工具箱
                </div>
                <h2 className="cx-text-title mt-1 text-[var(--cx-fg)]">
                  全部 {SKILL_FILES.length} 份文件 + 合并 Prompt，直接在线翻阅或打包带走
                </h2>
                <p className="cx-text-body mt-2 text-[var(--cx-muted)]">
                  包含可直接拷贝到新项目的 4 件套基础 CSS（色彩、动效、排版、小众原生控件全覆盖）、8 份设计手册与 2 份自动体检脚本。
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadZip}
                className="cx-pressable inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--cx-border-strong)] bg-[var(--cx-surface)] px-4 text-[12.5px] font-medium text-[var(--cx-fg)] hover:bg-[var(--cx-hover)]"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>打包下载全部 {SKILL_FILES.length + 1} 份文件</span>
              </button>
            </div>

            <div className="mb-4">
              <SegmentedControl
                options={[
                  { id: 'all', label: `全部 (${SKILL_FILES.length})` },
                  { id: 'root', label: '总宪法与指令' },
                  { id: 'reference', label: '8 份设计手册' },
                  { id: 'templates', label: 'CSS 地基与模板' },
                  { id: 'scripts', label: '自动体检脚本' },
                ]}
                value={libraryFilter}
                onChange={(next) => {
                  setLibraryFilter(next);
                  const nextList =
                    next === 'all'
                      ? SKILL_FILES
                      : next === 'root'
                        ? SKILL_FILES.filter((f) => f.folder === 'root' || f.folder === 'commands')
                        : SKILL_FILES.filter((f) => f.folder === next);
                  if (nextList[0]) setSelectedSkillId(nextList[0].id);
                }}
                ariaLabel="工具箱分类筛选"
                size="sm"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[284px_1fr] lg:h-[580px] overflow-hidden rounded-[var(--cx-radius-canvas)] border border-[var(--cx-border)] bg-[var(--cx-canvas)] shadow-[var(--cx-canvas-shadow)]">
              <div className="max-h-[220px] lg:max-h-none overflow-y-auto cx-scroll border-b lg:border-b-0 lg:border-r border-[var(--cx-border)] bg-[var(--cx-tray)] p-3 space-y-1">
                {filteredSkills.map((file) => {
                  const active = file.id === selectedSkill.id;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => setSelectedSkillId(file.id)}
                      className={`cx-pressable w-full rounded-[9px] px-3 py-2 text-left ${
                        active
                          ? 'bg-[var(--cx-canvas)] shadow-[var(--cx-canvas-shadow)]'
                          : 'hover:bg-[var(--cx-hover)]'
                      }`}
                    >
                      <div className="cx-code truncate text-[12px] font-medium text-[var(--cx-fg)]">
                        {file.path}
                      </div>
                      <div className="mt-0.5 truncate text-[11.5px] text-[var(--cx-subtle)]">
                        {file.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex h-[460px] lg:h-auto flex-col min-h-0 min-w-0 bg-[var(--cx-canvas)]">
                <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--cx-border)] px-5 py-3">
                  <div className="min-w-0">
                    <div className="cx-code truncate text-[12.5px] font-semibold text-[var(--cx-fg)]">
                      cupertino-craft/{selectedSkill.path}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySkillFile}
                    className="cx-pressable inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--cx-border)] bg-[var(--cx-tray)] px-3 py-1 text-[11.5px] text-[var(--cx-muted)] hover:text-[var(--cx-fg)]"
                  >
                    {copiedDoc ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--cx-diff-add-fg)]" strokeWidth={2} />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>复制源码</span>
                      </>
                    )}
                  </button>
                </div>

                <div key={selectedSkill.id} className="cx-tab-enter flex-1 overflow-y-auto cx-scroll p-6">
                  {selectedSkill.language === 'markdown' ? (
                    <MarkdownRenderer content={selectedSkill.content} />
                  ) : (
                    <pre className="overflow-x-auto rounded-[11px] border border-[var(--cx-border)] bg-[var(--cx-tray)] p-4 cx-code text-[12px] leading-[1.65] text-[var(--cx-fg)]">
                      {selectedSkill.content}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ==================== MINIMAL PUBLIC FOOTER ==================== */}
      <footer className="border-t border-[var(--cx-border)] bg-[var(--cx-bg)]">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8 text-[12.5px] text-[var(--cx-muted)]">
          <div className="flex items-center gap-2.5">
            <BrandGlyph />
            <span>Cupertino Craft v5.1 · Universal Codex × Apple Design Skill</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 cx-code text-[11.5px] text-[var(--cx-subtle)]">
            <span>MIT License</span>
            <span>·</span>
            <span>6-Gate Verified</span>
            <span>·</span>
            <span>Zero Dependencies</span>
          </div>
        </div>
      </footer>

      {/* ==================== APPEARANCE & POLISH PACK MODAL ==================== */}
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        theme={theme}
        onSetTheme={setTheme}
        activePackId={activePackId}
        onSelectPack={handleSelectPack}
        onImportThemeString={handleImportTheme}
      />

      {/* ==================== NON-BLOCKING TOP HUD TOAST ==================== */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="cx-chrome-glass cx-hud-enter fixed top-16 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-full border border-[var(--cx-border-strong)] px-4 py-1.5 text-[12.5px] text-[var(--cx-fg)] whitespace-nowrap"
        >
          <span>{toast.message}</span>
          {toast.undoAction && (
            <button
              type="button"
              onClick={() => {
                toast.undoAction?.();
                setToast(null);
              }}
              className="cx-code font-semibold text-[var(--cx-accent)] underline underline-offset-2"
            >
              撤销
            </button>
          )}
        </div>
      )}
    </div>
  );
}
