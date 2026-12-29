import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown } from 'lucide-react';

export interface CraftSelectOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
}

interface CraftSelectProps<T extends string = string> {
  options: readonly CraftSelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  minMenuWidth?: number;
  align?: 'left' | 'right';
}

interface MenuCoords {
  top: number;
  left: number;
  width: number;
}

export function CraftSelect<T extends string = string>({
  options,
  value,
  onChange,
  ariaLabel,
  minMenuWidth = 212,
  align = 'right',
}: CraftSelectProps<T>) {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, options.findIndex((o) => o.value === value))
  );
  const [coords, setCoords] = useState<MenuCoords>({ top: 0, left: 0, width: minMenuWidth });

  const currentOption = options.find((o) => o.value === value) ?? options[0];

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const width = Math.min(Math.max(minMenuWidth, rect.width), window.innerWidth - 24);
    const actualHeight = menuRef.current?.offsetHeight || options.length * 46 + 12;

    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < actualHeight + 16 && spaceAbove > actualHeight + 16;

    const rawLeft = align === 'right' ? rect.right - width : rect.left;
    const left = Math.max(12, Math.min(rawLeft, window.innerWidth - width - 12));
    const rawTop = openUp ? rect.top - actualHeight - 8 : rect.bottom + 8;
    const top = Math.max(12, Math.min(rawTop, window.innerHeight - actualHeight - 12));

    setCoords({ top, left, width });
  }, [align, minMenuWidth, options.length]);

  useLayoutEffect(() => {
    if (open) updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    setActiveIndex(Math.max(0, options.findIndex((o) => o.value === value)));

    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % options.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + options.length) % options.length);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const chosen = options[activeIndex];
        if (chosen) {
          onChange(chosen.value);
          setOpen(false);
          triggerRef.current?.focus();
        }
      }
    };

    const onReposition = () => updatePosition();

    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onReposition, true);
    window.addEventListener('resize', onReposition);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onReposition, true);
      window.removeEventListener('resize', onReposition);
    };
  }, [open, activeIndex, options, value, onChange, updatePosition]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`cx-pressable inline-flex h-7 items-center gap-1.5 rounded-[8px] px-2 text-[12.5px] whitespace-nowrap ${
          open
            ? 'bg-[var(--cx-active)] font-medium text-[var(--cx-fg)]'
            : 'text-[var(--cx-muted)] hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)]'
        }`}
      >
        <span>{currentOption.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[var(--cx-subtle)] transition-transform duration-150 ${
            open ? 'rotate-180 text-[var(--cx-fg)]' : ''
          }`}
          strokeWidth={1.85}
        />
      </button>

      {open &&
        createPortal(
          <div
            ref={menuRef}
            role="listbox"
            aria-label={ariaLabel}
            style={{
              position: 'fixed',
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              width: `${coords.width}px`,
            }}
            className="cx-chrome-glass cx-popover-enter z-50 rounded-[14px] border border-[var(--cx-border-strong)] p-1.5"
          >
            {options.map((opt, idx) => {
              const selected = opt.value === value;
              const highlighted = idx === activeIndex;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`cx-pressable flex w-full items-center justify-between gap-3 rounded-[9px] px-2.5 py-2 text-left ${
                    selected
                      ? 'bg-[var(--cx-active)] text-[var(--cx-fg)]'
                      : highlighted
                        ? 'bg-[var(--cx-hover)] text-[var(--cx-fg)]'
                        : 'text-[var(--cx-muted)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate text-[12.5px] font-medium text-[var(--cx-fg)]">
                      {opt.label}
                    </div>
                    {opt.description && (
                      <div className="mt-0.5 truncate text-[11px] text-[var(--cx-subtle)]">
                        {opt.description}
                      </div>
                    )}
                  </div>
                  <Check
                    className={`h-3.5 w-3.5 shrink-0 text-[var(--cx-accent)] transition-opacity duration-150 ${
                      selected ? 'opacity-100' : 'opacity-0'
                    }`}
                    strokeWidth={2.2}
                  />
                </button>
              );
            })}
          </div>,
          document.body
        )}
    </>
  );
}
