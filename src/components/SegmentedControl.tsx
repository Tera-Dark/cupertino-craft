import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';

export interface SegmentOption<T extends string> {
  id: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  size?: 'sm' | 'md';
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'md',
}: SegmentedControlProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const measure = useCallback(() => {
    const activeBtn = buttonRefs.current[value];
    if (!activeBtn) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [value]);

  useLayoutEffect(() => {
    measure();
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, options]);

  const paddingClass = size === 'sm' ? 'px-2.5 py-1 text-[12px]' : 'px-3 py-1.5 text-[12.5px]';

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className="relative inline-flex max-w-full overflow-x-auto cx-scroll rounded-[10px] border border-[var(--cx-border)] bg-[var(--cx-tray)] p-0.5"
    >
      {/* Spring-sliding pill indicator */}
      {indicator.ready && (
        <div
          aria-hidden="true"
          className="cx-segment-pill pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-[8px] border border-[var(--cx-border)] bg-[var(--cx-surface)] shadow-[var(--cx-canvas-shadow)]"
          style={{
            width: `${indicator.width}px`,
            transform: `translateX(${indicator.left}px)`,
          }}
        />
      )}

      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            ref={(node) => {
              buttonRefs.current[opt.id] = node;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`relative z-10 whitespace-nowrap rounded-[8px] transition-colors duration-150 ${paddingClass} ${
              active
                ? 'font-medium text-[var(--cx-fg)]'
                : 'text-[var(--cx-muted)] hover:text-[var(--cx-fg)]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
