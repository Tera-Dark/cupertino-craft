import React, { useEffect, useRef, useState } from 'react';
import { Check, Moon, Sun } from 'lucide-react';
import { SKILL_FILES, buildCombinedSkillMarkdown } from './data/skillFiles';
import { createZipBlob, triggerFileDownload } from './utils/zipBuilder';
import { copyToClipboard } from './utils/clipboard';
import { OverviewSection } from './components/OverviewSection';
import { SkillExplorer } from './components/SkillExplorer';
import { CommandPlaybooks } from './components/CommandPlaybooks';
import { InteractiveLab } from './components/InteractiveLab';
import { AuditChecklist } from './components/AuditChecklist';

type AppTab = 'overview' | 'files' | 'commands' | 'lab' | 'audit';

const NAV_ITEMS: { key: AppTab; label: string }[] = [
  { key: 'overview', label: '概览' },
  { key: 'files', label: 'Skill 文件' },
  { key: 'commands', label: '指令集' },
  { key: 'lab', label: '交互实验台' },
  { key: 'audit', label: '审计规范' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('overview');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('cc-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });
  const [combinedCopied, setCombinedCopied] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copiedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('cc-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage quota / sandbox restrictions
    }
  }, [darkMode]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleCopyCombined = async () => {
    const combined = buildCombinedSkillMarkdown();
    await copyToClipboard(combined);
    setCombinedCopied(true);
    showToast('已复制完整合并版 Skill（可直接粘贴到任意 AI）');
    if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    copiedTimerRef.current = window.setTimeout(() => setCombinedCopied(false), 2000);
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
    triggerFileDownload(blob, 'cupertino-craft-skill.zip');
    showToast(`已导出 cupertino-craft-skill.zip（共 ${entries.length} 份 GitHub 就绪文件）`);
  };

  const navigateTo = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] dark:bg-[#0B0B0D] dark:text-[#F5F5F7] transition-colors duration-200">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-14 vibrancy-header border-b border-black/[0.08] dark:border-white/[0.10]">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('overview')}
            className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap shrink-0"
          >
            Cupertino Craft
          </button>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav
            aria-label="主导航"
            className="hidden md:flex h-full items-center gap-7 text-[13.5px] font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => navigateTo(item.key)}
                  className={`relative flex h-full items-center transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                      : 'text-black/52 hover:text-[#1D1D1F] dark:text-white/55 dark:hover:text-[#F5F5F7]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#0071E3] dark:bg-[#0A84FF]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadZip}
              className="rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] active:scale-[0.98] px-4 py-1.5 text-[13px] font-medium text-white transition whitespace-nowrap shrink-0"
            >
              下载 Skill 包
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-5">
        {/* Workspace Utility Row (Theme Toggle + Mobile Nav) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          {/* Mobile Navigation Segmented Bar */}
          <nav
            aria-label="移动端主导航"
            className="flex md:hidden overflow-x-auto rounded-[10px] bg-black/[0.05] dark:bg-white/[0.08] p-0.5 max-w-full"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => navigateTo(item.key)}
                  className={`rounded-[8px] px-3 py-1.5 text-[12.5px] font-medium transition whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-xs'
                      : 'text-black/55 dark:text-white/55'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2 text-[12.5px] text-black/48 dark:text-white/48">
            <span>Skill 名称：</span>
            <span className="font-mono text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80">
              cupertino-craft
            </span>
            <span aria-hidden="true">·</span>
            <span>兼容 Claude Code · Antigravity · Cursor · Codex · 通用大模型</span>
          </div>

          {/* Appearance Toggle (Light / Dark) */}
          <div className="inline-flex items-center rounded-[9px] bg-black/[0.05] dark:bg-white/[0.08] p-0.5 ml-auto">
            <button
              type="button"
              onClick={() => setDarkMode(false)}
              className={`inline-flex items-center gap-1.5 rounded-[7px] px-2.5 py-1 text-[12px] font-medium transition whitespace-nowrap shrink-0 ${
                !darkMode
                  ? 'bg-white text-[#1D1D1F] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-white/55 hover:text-white'
              }`}
            >
              <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>浅色</span>
            </button>
            <button
              type="button"
              onClick={() => setDarkMode(true)}
              className={`inline-flex items-center gap-1.5 rounded-[7px] px-2.5 py-1 text-[12px] font-medium transition whitespace-nowrap shrink-0 ${
                darkMode
                  ? 'bg-[#2C2C2E] text-[#F5F5F7] shadow-[0_1px_2px_rgba(0,0,0,0.3)]'
                  : 'text-black/55 hover:text-black'
              }`}
            >
              <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>深色</span>
            </button>
          </div>
        </div>

        {/* Active View */}
        {activeTab === 'overview' && (
          <OverviewSection
            onNavigate={(tab) => navigateTo(tab)}
            onCopyCombined={handleCopyCombined}
            onDownloadZip={handleDownloadZip}
            combinedCopied={combinedCopied}
          />
        )}

        {activeTab === 'files' && (
          <SkillExplorer
            onCopyCombined={handleCopyCombined}
            onDownloadZip={handleDownloadZip}
            combinedCopied={combinedCopied}
          />
        )}

        {activeTab === 'commands' && <CommandPlaybooks />}

        {activeTab === 'lab' && <InteractiveLab />}

        {activeTab === 'audit' && <AuditChecklist />}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-black/[0.07] dark:border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8 text-[12.5px] text-black/48 dark:text-white/48">
          <span>Cupertino Craft · Apple 设计哲学 × Impeccable 架构 Skill 工作台</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigateTo('files')}
              className="hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors"
            >
              浏览 SKILL.md
            </button>
            <button
              type="button"
              onClick={handleCopyCombined}
              className="hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors"
            >
              复制单文件 Prompt
            </button>
            <button
              type="button"
              onClick={handleDownloadZip}
              className="hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors"
            >
              导出 .zip
            </button>
          </div>
        </div>
      </footer>

      {/* Subtle Apple Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-full bg-[#1D1D1F]/92 dark:bg-[#2C2C2E]/95 backdrop-blur-xl px-4 py-2.5 text-[13px] font-medium text-white shadow-[0_12px_32px_rgba(0,0,0,0.22)] ring-1 ring-white/15 whitespace-nowrap"
        >
          <Check className="h-4 w-4 text-[#30D158]" strokeWidth={2} />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
