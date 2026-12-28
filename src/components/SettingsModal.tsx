import React, { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { POLISH_PACKS, type PolishPack } from '../data/codexWorkspaceData';
import { copyToClipboard } from '../utils/clipboard';
import { SegmentedControl } from './SegmentedControl';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  theme: 'light' | 'dark' | 'oled';
  onSetTheme: (theme: 'light' | 'dark' | 'oled') => void;
  activePackId: string;
  onSelectPack: (pack: PolishPack) => void;
  onImportThemeString: (raw: string) => void;
}

export function SettingsModal({
  open,
  onClose,
  theme,
  onSetTheme,
  activePackId,
  onSelectPack,
  onImportThemeString,
}: SettingsModalProps) {
  const [importDraft, setImportDraft] = useState('');
  const [copiedStr, setCopiedStr] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  const activePack = POLISH_PACKS.find((p) => p.id === activePackId) ?? POLISH_PACKS[0];

  const handleCopyTheme = async () => {
    await copyToClipboard(activePack.codexThemeString);
    setCopiedStr(true);
    setTimeout(() => setCopiedStr(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="外观主题与风格预设"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4"
      onClick={onClose}
    >
      <div
        className="cx-chrome-glass cx-modal-enter flex max-h-[86vh] w-full max-w-[640px] flex-col overflow-hidden rounded-[var(--cx-radius-panel)] border border-[var(--cx-border-strong)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-[50px] shrink-0 items-center justify-between border-b border-[var(--cx-border)] px-5">
          <span className="text-[14.5px] font-semibold text-[var(--cx-fg)]">
            外观明暗与 4 套热插拔皮肤
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭窗口"
            className="cx-pressable flex h-7 w-7 items-center justify-center rounded-[7px] text-[var(--cx-muted)] hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)]"
          >
            <X className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto cx-scroll bg-[var(--cx-canvas)] p-5 space-y-6">
          {/* Base Theme */}
          <div className="space-y-2">
            <div className="text-[13px] font-medium text-[var(--cx-fg)]">明暗模式</div>
            <SegmentedControl
              options={[
                { id: 'light', label: '浅色 Light' },
                { id: 'dark', label: '深色 Dark' },
                { id: 'oled', label: 'OLED 纯黑' },
              ]}
              value={theme}
              onChange={onSetTheme}
              ariaLabel="选择明暗模式"
              size="sm"
            />
          </div>

          {/* 4 Pluggable Polish Packs */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-[var(--cx-fg)]">
                4 套零侵入风格预设
              </span>
              <span className="text-[12px] text-[var(--cx-subtle)]">
                只换视觉气质，不改交互骨架
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              {POLISH_PACKS.map((pack) => {
                const active = pack.id === activePackId;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => onSelectPack(pack)}
                    className={`cx-pressable w-full rounded-[12px] border p-3.5 text-left ${
                      active
                        ? 'border-[var(--cx-fg)] bg-[var(--cx-tray)]'
                        : 'border-[var(--cx-border)] hover:bg-[var(--cx-hover)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-medium text-[var(--cx-fg)]">
                        {pack.name}
                      </span>
                      <span className="cx-code text-[11px] text-[var(--cx-muted)]">
                        {pack.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px] leading-[1.58] text-[var(--cx-muted)]">
                      {pack.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* codex-theme-v1 Import / Export */}
          <div className="space-y-2 border-t border-[var(--cx-border)] pt-4">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-[var(--cx-fg)]">
                主题配置分享（codex-theme-v1）
              </span>
              <button
                type="button"
                onClick={handleCopyTheme}
                className="inline-flex items-center gap-1 cx-code text-[11.5px] text-[var(--cx-muted)] hover:text-[var(--cx-fg)]"
              >
                {copiedStr ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--cx-diff-add-fg)]" strokeWidth={1.9} />
                    <span>已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>复制当前配置</span>
                  </>
                )}
              </button>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={importDraft}
                onChange={(e) => setImportDraft(e.target.value)}
                placeholder='粘贴 codex-theme-v1:{"codeThemeId":"cupertino-codex",...}'
                className="flex-1 rounded-[8px] border border-[var(--cx-border-strong)] bg-[var(--cx-surface)] px-3 py-1.5 cx-code text-[12px] text-[var(--cx-fg)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (!importDraft.trim()) return;
                  onImportThemeString(importDraft.trim());
                  setImportDraft('');
                }}
                className="cx-pressable rounded-[8px] bg-[var(--cx-action-bg)] px-3.5 py-1.5 text-[12px] font-medium text-[var(--cx-action-fg)] whitespace-nowrap"
              >
                导入
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
