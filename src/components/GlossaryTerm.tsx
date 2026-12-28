import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { GLOSSARY } from '../data/glossaryData';

interface GlossaryTermProps {
  id: keyof typeof GLOSSARY;
  children?: React.ReactNode;
}

interface PopoverCoords {
  top: number;
  left: number;
  placement: 'bottom' | 'top';
}

export function GlossaryTerm({ id, children }: GlossaryTermProps) {
  const entry = GLOSSARY[id];
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<PopoverCoords>({ top: 0, left: 0, placement: 'bottom' });

  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cardWidth = Math.min(312, window.innerWidth - 32);
    const actualHeight = popoverRef.current?.offsetHeight || 210;
    const spaceBelow = window.innerHeight - rect.bottom;
    const placement: 'bottom' | 'top' =
      spaceBelow < actualHeight + 18 && rect.top > actualHeight + 18 ? 'top' : 'bottom';

    const rawLeft = rect.left + rect.width / 2 - cardWidth / 2;
    const clampedLeft = Math.max(16, Math.min(rawLeft, window.innerWidth - cardWidth - 16));
    const rawTop = placement === 'bottom' ? rect.bottom + 10 : rect.top - actualHeight - 10;
    const clampedTop = Math.max(12, Math.min(rawTop, window.innerHeight - actualHeight - 12));

    setCoords({ top: clampedTop, left: clampedLeft, placement });
  }, []);

  useLayoutEffect(() => {
    if (open) updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    updatePosition();

    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const onScrollOrResize = () => updatePosition();

    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScrollOrResize, true);
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScrollOrResize, true);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [open, updatePosition]);

  if (!entry) return <>{children}</>;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((v) => !v)}
        className={`cx-pressable inline items-baseline rounded-[4px] border-b border-dashed px-0.5 font-medium text-[var(--cx-fg)] transition-colors ${
          open
            ? 'border-[var(--cx-accent)] bg-[var(--cx-accent-soft)] text-[var(--cx-accent)]'
            : 'border-[var(--cx-subtle)] hover:border-[var(--cx-fg)] hover:bg-[var(--cx-hover)]'
        }`}
      >
        {children ?? entry.label}
      </button>

      {open &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label={`${entry.label} 名词解析`}
            style={{
              position: 'fixed',
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              width: 'min(312px, calc(100vw - 32px))',
            }}
            className="cx-chrome-glass cx-popover-enter z-50 rounded-[14px] border border-[var(--cx-border-strong)] p-4 text-left"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="text-[14px] font-semibold text-[var(--cx-fg)]">
                {entry.label}
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="关闭解析卡片"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] text-[var(--cx-muted)] hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>

            <p className="mt-2 text-[13px] leading-[1.6] text-[var(--cx-fg)]">
              {entry.plainSummary}
            </p>

            <div className="mt-2.5 rounded-[9px] bg-[var(--cx-tray)] px-3 py-2 text-[12px] leading-[1.55] text-[var(--cx-muted)]">
              <span className="font-medium text-[var(--cx-fg)]">直观好处：</span>
              {entry.whyItMatters}
            </div>

            <div className="mt-2.5 border-t border-[var(--cx-border)] pt-2 cx-code text-[11px] text-[var(--cx-subtle)]">
              {entry.technicalTerm}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
