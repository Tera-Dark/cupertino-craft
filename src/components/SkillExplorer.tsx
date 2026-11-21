import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCode2,
  FileText,
  FolderOpen,
  Terminal,
} from 'lucide-react';
import { SKILL_FILES, type SkillFile } from '../data/skillFiles';
import { copyToClipboard } from '../utils/clipboard';
import { MarkdownRenderer } from './MarkdownRenderer';

interface SkillExplorerProps {
  onCopyCombined: () => void;
  onDownloadZip: () => void;
  combinedCopied: boolean;
}

const FOLDER_GROUPS: { key: SkillFile['folder']; label: string }[] = [
  { key: 'root', label: 'cupertino-craft/' },
  { key: 'reference', label: 'reference/' },
  { key: 'commands', label: 'commands/' },
  { key: 'templates', label: 'templates/' },
];

export function SkillExplorer({
  onCopyCombined,
  onDownloadZip,
  combinedCopied,
}: SkillExplorerProps) {
  const [selectedId, setSelectedId] = useState<string>(SKILL_FILES[0].id);
  const [viewMode, setViewMode] = useState<'rendered' | 'raw'>('rendered');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const docBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    docBodyRef.current?.scrollTo({ top: 0 });
  }, [selectedId, viewMode]);

  const selectedFile = useMemo(
    () => SKILL_FILES.find((f) => f.id === selectedId) ?? SKILL_FILES[0],
    [selectedId]
  );

  const lineCount = useMemo(
    () => selectedFile.content.trim().split('\n').length,
    [selectedFile]
  );

  const charCount = useMemo(() => selectedFile.content.length, [selectedFile]);

  const handleCopyCurrent = async () => {
    await copyToClipboard(selectedFile.content);
    setCopiedId(selectedFile.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Top Action Context Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-2">
        <div className="space-y-1.5">
          <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]">
            Skill 完整文件包
          </h1>
          <p className="text-[14.5px] text-black/60 dark:text-white/62">
            遵循 <span className="font-mono text-[13px]">pbakaus/impeccable</span> 的分目录按需加载结构，解压即可放入 <span className="font-mono text-[13px]">.claude/skills/</span>、<span className="font-mono text-[13px]">.cursor/</span> 或合并粘贴给任意通用 AI。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onCopyCombined}
            className="inline-flex items-center gap-2 rounded-full bg-black/[0.05] hover:bg-black/[0.09] dark:bg-white/[0.09] dark:hover:bg-white/[0.15] active:scale-[0.98] px-4 py-2 text-[13.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] transition whitespace-nowrap shrink-0"
          >
            {combinedCopied ? (
              <>
                <Check className="h-4 w-4 text-[#248A3D] dark:text-[#30D158]" strokeWidth={1.75} />
                <span>已复制完整合并版</span>
              </>
            ) : (
              <>
                <Terminal className="h-4 w-4" strokeWidth={1.75} />
                <span>复制完整合并版（直粘任意 AI）</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onDownloadZip}
            className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] active:scale-[0.98] px-4 py-2 text-[13.5px] font-medium text-white transition whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" strokeWidth={1.75} />
            <span>下载 .zip 文件包</span>
          </button>
        </div>
      </div>

      {/* macOS Split View Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[20px] bg-white dark:bg-[#161618] ring-1 ring-black/[0.07] dark:ring-white/[0.09] min-h-[680px]">
        {/* Sidebar File Tree (260px aesthetic) */}
        <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-black/[0.07] dark:border-white/[0.09] bg-[#FBFBFD] dark:bg-[#131315] p-3.5">
          <div className="space-y-5">
            {FOLDER_GROUPS.map((group) => {
              const files = SKILL_FILES.filter((f) => f.folder === group.key);
              if (files.length === 0) return null;
              return (
                <div key={group.key}>
                  <div className="mb-1.5 flex items-center gap-1.5 px-2.5 text-[12px] font-medium text-black/45 dark:text-white/45">
                    <FolderOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span className="font-mono">{group.label}</span>
                  </div>
                  <div className="space-y-0.5">
                    {files.map((file) => {
                      const active = file.id === selectedFile.id;
                      const Icon = file.language === 'css' ? FileCode2 : FileText;
                      return (
                        <button
                          key={file.id}
                          type="button"
                          onClick={() => setSelectedId(file.id)}
                          className={`w-full flex items-start gap-2.5 rounded-[10px] px-2.5 py-2 text-left transition-colors ${
                            active
                              ? 'bg-[#0071E3]/[0.10] dark:bg-[#0A84FF]/[0.18] text-[#0071E3] dark:text-[#64D2FF]'
                              : 'text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80 hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                          }`}
                        >
                          <Icon
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              active
                                ? 'text-[#0071E3] dark:text-[#64D2FF]'
                                : 'text-black/40 dark:text-white/40'
                            }`}
                            strokeWidth={1.75}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-mono text-[12.5px] font-medium">
                              {file.title}
                            </div>
                            <div
                              className={`truncate text-[11.5px] mt-0.5 ${
                                active
                                  ? 'text-[#0071E3]/80 dark:text-[#64D2FF]/80'
                                  : 'text-black/45 dark:text-white/45'
                              }`}
                            >
                              {file.subtitle}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Document Viewport */}
        <div className="lg:col-span-9 flex flex-col min-w-0">
          {/* Document Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.07] dark:border-white/[0.09] px-6 py-3.5 bg-white/80 dark:bg-[#161618]/80">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[13px] font-mono font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                <span className="truncate">cupertino-craft/{selectedFile.path}</span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-black/48 dark:text-white/48 tabular-nums">
                <span>{selectedFile.role}</span>
                <span aria-hidden="true">·</span>
                <span>{lineCount} 行</span>
                <span aria-hidden="true">·</span>
                <span>{(charCount / 1000).toFixed(1)}k 字符</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {selectedFile.language === 'markdown' && (
                <div className="inline-flex rounded-[9px] bg-black/[0.05] dark:bg-white/[0.08] p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('rendered')}
                    className={`rounded-[7px] px-3 py-1 text-[12.5px] font-medium transition whitespace-nowrap shrink-0 ${
                      viewMode === 'rendered'
                        ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                        : 'text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white'
                    }`}
                  >
                    阅读视图
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('raw')}
                    className={`rounded-[7px] px-3 py-1 text-[12.5px] font-medium transition whitespace-nowrap shrink-0 ${
                      viewMode === 'raw'
                        ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                        : 'text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white'
                    }`}
                  >
                    Markdown 源码
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleCopyCurrent}
                className="inline-flex items-center gap-1.5 rounded-[8px] bg-black/[0.05] hover:bg-black/[0.09] dark:bg-white/[0.09] dark:hover:bg-white/[0.15] px-3 py-1.5 text-[12.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] transition whitespace-nowrap shrink-0"
              >
                {copiedId === selectedFile.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#248A3D] dark:text-[#30D158]" strokeWidth={1.75} />
                    <span>已复制当前文件</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>复制当前文件</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Document Body */}
          <div
            ref={docBodyRef}
            className="apple-scroll flex-1 overflow-y-auto px-6 sm:px-9 py-7 max-h-[760px]"
          >
            {viewMode === 'raw' && selectedFile.language === 'markdown' ? (
              <pre className="overflow-x-auto rounded-[12px] bg-[#F5F5F7] dark:bg-[#111113] p-5 font-mono text-[12.5px] leading-[1.68] text-[#1D1D1F] dark:text-[#E5E5EA] whitespace-pre-wrap break-words">
                {selectedFile.content}
              </pre>
            ) : (
              <MarkdownRenderer
                content={selectedFile.content}
                language={selectedFile.language}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
