import React, { useMemo, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import {
  CUPERTINO_COMMANDS,
  type CommandPhase,
} from '../data/commandsAndRules';
import { copyToClipboard } from '../utils/clipboard';

const PHASES: { key: CommandPhase; label: string }[] = [
  { key: 'all', label: `全部 ${CUPERTINO_COMMANDS.length} 条` },
  { key: 'shape', label: '规划与设定' },
  { key: 'steer', label: '苹果味调校' },
  { key: 'review', label: '诊断与审计' },
  { key: 'finish', label: '打磨与交付' },
];

export function CommandPlaybooks() {
  const [phase, setPhase] = useState<CommandPhase>('all');
  const [selectedId, setSelectedId] = useState<string>(CUPERTINO_COMMANDS[3].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      phase === 'all'
        ? CUPERTINO_COMMANDS
        : CUPERTINO_COMMANDS.filter((c) => c.phase === phase),
    [phase]
  );

  const selected = useMemo(
    () =>
      filtered.find((c) => c.id === selectedId) ??
      filtered[0] ??
      CUPERTINO_COMMANDS[0],
    [filtered, selectedId]
  );

  const copyText = async (text: string, key: string) => {
    await copyToClipboard(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header + Segmented Phase Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-2">
        <div className="space-y-1.5">
          <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]">
            /cupertino 指令路由器
          </h1>
          <p className="text-[14.5px] text-black/60 dark:text-white/62 max-w-[66ch]">
            融合 <span className="font-mono text-[13px]">pbakaus/impeccable</span> 的精准设计词表与 Apple 2026 HIG，用 {CUPERTINO_COMMANDS.length} 条原子级动词替代模糊的“帮我做好看点”，每条指令直接路由到对应专项手册。
          </p>
        </div>

        <div
          role="tablist"
          aria-label="按阶段筛选指令"
          className="inline-flex flex-wrap rounded-[10px] bg-black/[0.05] dark:bg-white/[0.08] p-0.5 self-start lg:self-auto"
        >
          {PHASES.map((p) => {
            const active = phase === p.key;
            return (
              <button
                key={p.key}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setPhase(p.key)}
                className={`rounded-[8px] px-3 py-1.5 text-[12.5px] font-medium transition whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Command List (Grouped Inset style) */}
        <div className="lg:col-span-5 overflow-hidden rounded-[18px] bg-white dark:bg-[#161618] ring-1 ring-black/[0.06] dark:ring-white/[0.08]">
          {filtered.map((cmd, idx) => {
            const active = cmd.id === selected.id;
            return (
              <React.Fragment key={cmd.id}>
                {idx > 0 && (
                  <div className="ml-4 h-px bg-black/[0.06] dark:bg-white/[0.08]" />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedId(cmd.id)}
                  className={`w-full px-4 py-3.5 text-left transition-colors flex items-start justify-between gap-3 ${
                    active
                      ? 'bg-[#0071E3]/[0.08] dark:bg-[#0A84FF]/[0.15]'
                      : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-[13.5px] font-medium ${
                          active
                            ? 'text-[#0071E3] dark:text-[#64D2FF]'
                            : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                        }`}
                      >
                        {cmd.command}
                      </span>
                    </div>
                    <div className="mt-1 text-[13.5px] text-black/65 dark:text-white/68 truncate">
                      {cmd.title}
                    </div>
                  </div>
                  <span className="text-[12px] text-black/42 dark:text-white/42 whitespace-nowrap shrink-0 mt-0.5">
                    {cmd.phaseLabel}
                  </span>
                </button>
              </React.Fragment>
            );
          })}
        </div>

        {/* Selected Command Playbook Detail */}
        <div className="lg:col-span-7 rounded-[20px] bg-white dark:bg-[#161618] p-6 sm:p-8 ring-1 ring-black/[0.06] dark:ring-white/[0.08] space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/[0.07] dark:border-white/[0.08] pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-black/50 dark:text-white/50">
                <span>{selected.phaseLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{selected.impeccableOrigin}</span>
                <span aria-hidden="true">·</span>
                <span>{selected.applePrinciple}</span>
              </div>
              <h2 className="mt-2 font-mono text-[24px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                {selected.command}
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-black/68 dark:text-white/68">
                {selected.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => copyText(selected.promptExample, selected.id)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] active:scale-[0.98] px-4 py-2 text-[13px] font-medium text-white transition whitespace-nowrap shrink-0"
            >
              {copiedKey === selected.id ? (
                <>
                  <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>已复制示例指令</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>复制调用示例</span>
                </>
              )}
            </button>
          </div>

          {/* Prompt Invocation */}
          <div className="rounded-[12px] bg-[#F5F5F7] dark:bg-[#111113] p-4 ring-1 ring-black/[0.05] dark:ring-white/[0.07]">
            <div className="flex items-center gap-2 text-[12px] text-black/48 dark:text-white/48 mb-1.5">
              <Terminal className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>对话调用示例</span>
            </div>
            <p className="font-mono text-[13px] leading-[1.6] text-[#1D1D1F] dark:text-[#F5F5F7]">
              {selected.promptExample}
            </p>
          </div>

          {/* Execution Steps */}
          <div className="space-y-3">
            <h3 className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              AI 执行剧本（SOP）
            </h3>
            <ol className="space-y-2.5">
              {selected.steps.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-[14.5px] leading-[1.6] text-black/75 dark:text-white/78"
                >
                  <span className="mt-0.5 font-mono text-[12px] font-medium text-[#0071E3] dark:text-[#64D2FF] tabular-nums shrink-0">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Before / After Delta */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-[14px] bg-[#D70015]/[0.05] dark:bg-[#FF453A]/[0.10] p-4">
              <div className="text-[12px] font-semibold text-[#D70015] dark:text-[#FF6961]">
                执行前 · 常见 AI 问题
              </div>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80">
                {selected.beforeOutcome}
              </p>
            </div>
            <div className="rounded-[14px] bg-[#248A3D]/[0.06] dark:bg-[#30D158]/[0.10] p-4">
              <div className="text-[12px] font-semibold text-[#248A3D] dark:text-[#30D158]">
                执行后 · Cupertino Craft 效果
              </div>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80">
                {selected.afterOutcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
