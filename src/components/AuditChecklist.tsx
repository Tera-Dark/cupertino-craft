import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { ANTI_SLOP_RULES, type AntiSlopRule } from '../data/commandsAndRules';
import { copyToClipboard } from '../utils/clipboard';

type CategoryFilter = 'all' | AntiSlopRule['category'];
type SeverityFilter = 'all' | AntiSlopRule['severity'];

const CATEGORIES: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: '全部类别' },
  { key: 'geometry', label: '几何与空间' },
  { key: 'chrome', label: '去装饰与克制' },
  { key: 'color', label: '色彩与材质' },
  { key: 'typography', label: '排版与文案' },
  { key: 'motion', label: '动效与交互' },
  { key: 'interaction', label: '液态玻璃与交互' },
];

const SEVERITIES: { key: SeverityFilter; label: string }[] = [
  { key: 'all', label: '全部级别' },
  { key: 'P0', label: 'P0 阻断' },
  { key: 'P1', label: 'P1 严重' },
  { key: 'P2', label: 'P2 打磨' },
];

export function AuditChecklist() {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [severity, setSeverity] = useState<SeverityFilter>('all');
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = window.localStorage.getItem('cc-audit-checked');
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem('cc-audit-checked', JSON.stringify(checkedIds));
    } catch {
      // Ignore storage restrictions
    }
  }, [checkedIds]);

  const filtered = useMemo(
    () =>
      ANTI_SLOP_RULES.filter(
        (r) =>
          (category === 'all' || r.category === category) &&
          (severity === 'all' || r.severity === severity)
      ),
    [category, severity]
  );

  const checkedCount = useMemo(
    () => Object.values(checkedIds).filter(Boolean).length,
    [checkedIds]
  );

  const toggleRule = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyAuditPrompt = async () => {
    const prompt = [
      '请作为遵循 Cupertino Craft v2.0 (Apple 2026 HIG × Impeccable) 的资深设计工程师，对当前界面源码执行 /cupertino audit 确定性审查。',
      `逐条检查以下 ${ANTI_SLOP_RULES.length} 条核心红线，按 P0（阻断）/ P1（严重）/ P2（打磨）输出具体 path:line 定位、实测数值与修复 Diff：`,
      ...ANTI_SLOP_RULES.map(
        (r) => `- [${r.code}][${r.severity}] ${r.title}：${r.whyItMatters}`
      ),
    ].join('\n');
    await copyToClipboard(prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header + Actions */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-2">
        <div className="space-y-1.5">
          <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]">
            确定性反 AI 味审计清单
          </h1>
          <p className="text-[14.5px] text-black/60 dark:text-white/62 max-w-[66ch]">
            源自 Impeccable 的零主观废话检测思想：每条规则都附带 ❌ 常见 AI 错法 与 ✅ Apple 规范写法，可直接勾选自检或一键复制为审计指令发给任意 AI。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {checkedCount > 0 && (
            <button
              type="button"
              onClick={() => setCheckedIds({})}
              className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] hover:bg-black/[0.09] dark:bg-white/[0.09] dark:hover:bg-white/[0.15] px-3.5 py-2 text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] transition whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>重置勾选</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyAuditPrompt}
            className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] active:scale-[0.98] px-4 py-2 text-[13.5px] font-medium text-white transition whitespace-nowrap shrink-0"
          >
            {copiedPrompt ? (
              <>
                <Check className="h-4 w-4" strokeWidth={1.75} />
                <span>已复制 /cupertino audit 审查指令</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" strokeWidth={1.75} />
                <span>复制 /cupertino audit 审查指令</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter & Progress Bar */}
      <div className="flex flex-col gap-3 rounded-[16px] bg-white dark:bg-[#161618] px-5 py-4 ring-1 ring-black/[0.06] dark:ring-white/[0.08]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="按类别筛选审计规则"
            className="inline-flex flex-wrap rounded-[9px] bg-black/[0.05] dark:bg-white/[0.08] p-0.5 self-start lg:self-auto"
          >
            {CATEGORIES.map((c) => {
              const active = category === c.key;
              return (
                <button
                  key={c.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setCategory(c.key)}
                  className={`rounded-[7px] px-3 py-1 text-[12.5px] font-medium transition whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                      : 'text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-[13px] text-black/55 dark:text-white/55 tabular-nums shrink-0">
            <span>
              自检进度 {checkedCount} / {ANTI_SLOP_RULES.length}
            </span>
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.12]">
              <div
                className="h-full bg-[#248A3D] dark:bg-[#30D158] transition-all duration-200"
                style={{
                  width: `${(checkedCount / ANTI_SLOP_RULES.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] dark:border-white/[0.08] pt-3">
          <div
            role="tablist"
            aria-label="按严重级别筛选"
            className="inline-flex flex-wrap rounded-[9px] bg-black/[0.05] dark:bg-white/[0.08] p-0.5"
          >
            {SEVERITIES.map((s) => {
              const active = severity === s.key;
              return (
                <button
                  key={s.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSeverity(s.key)}
                  className={`rounded-[7px] px-2.5 py-1 text-[12px] font-medium transition whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                      : 'text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
          <span className="text-[12.5px] text-black/48 dark:text-white/48 tabular-nums">
            当前显示 {filtered.length} / {ANTI_SLOP_RULES.length} 条规则
          </span>
        </div>
      </div>

      {/* Empty Filter State */}
      {filtered.length === 0 && (
        <div className="rounded-[20px] bg-white dark:bg-[#161618] p-10 text-center ring-1 ring-black/[0.06] dark:ring-white/[0.08] space-y-3">
          <p className="text-[15px] text-black/62 dark:text-white/62">
            当前类别与级别组合下没有匹配规则。
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setSeverity('all');
            }}
            className="rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] px-4 py-2 text-[13px] font-medium text-white transition"
          >
            显示全部 {ANTI_SLOP_RULES.length} 条规则
          </button>
        </div>
      )}

      {/* Rules List */}
      <div className="space-y-4">
        {filtered.map((rule) => {
          const checked = Boolean(checkedIds[rule.id]);
          const severityTone =
            rule.severity === 'P0'
              ? 'text-[#D70015] dark:text-[#FF6961]'
              : rule.severity === 'P1'
                ? 'text-[#B25000] dark:text-[#FF9F0A]'
                : 'text-black/55 dark:text-white/55';

          return (
            <div
              key={rule.id}
              className={`rounded-[20px] bg-white dark:bg-[#161618] p-6 ring-1 transition ${
                checked
                  ? 'ring-[#248A3D]/35 dark:ring-[#30D158]/40 opacity-85'
                  : 'ring-black/[0.06] dark:ring-white/[0.08]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    aria-label={`标记规则 ${rule.code} 已通过`}
                    onClick={() => toggleRule(rule.id)}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] transition ${
                      checked
                        ? 'bg-[#248A3D] dark:bg-[#30D158] text-white'
                        : 'border border-black/22 dark:border-white/25 hover:border-[#0071E3]'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" strokeWidth={2.2} />}
                  </button>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
                      <span className="font-mono font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {rule.code}
                      </span>
                      <span aria-hidden="true" className="text-black/30 dark:text-white/30">
                        ·
                      </span>
                      <span className={`font-mono font-medium ${severityTone}`}>
                        {rule.severity === 'P0'
                          ? 'P0 阻断'
                          : rule.severity === 'P1'
                            ? 'P1 严重'
                            : 'P2 打磨'}
                      </span>
                      <span aria-hidden="true" className="text-black/30 dark:text-white/30">
                        ·
                      </span>
                      <span className="text-black/48 dark:text-white/48">
                        {rule.categoryLabel}
                      </span>
                    </div>

                    <h2 className="mt-1.5 text-[17px] font-semibold tracking-[-0.012em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {rule.title}
                    </h2>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-black/62 dark:text-white/64">
                      {rule.whyItMatters}
                    </p>
                  </div>
                </div>
              </div>

              {/* Code Diff Comparison */}
              <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-[12px] bg-[#D70015]/[0.04] dark:bg-[#FF453A]/[0.08] ring-1 ring-[#D70015]/[0.12] dark:ring-[#FF453A]/[0.18]">
                  <div className="border-b border-[#D70015]/[0.10] dark:border-[#FF453A]/[0.15] px-3.5 py-2 text-[12px] font-medium text-[#D70015] dark:text-[#FF6961]">
                    AI 常见错法
                  </div>
                  <pre className="overflow-x-auto p-3.5 font-mono text-[12px] leading-[1.6] text-[#1D1D1F]/85 dark:text-[#F5F5F7]/85">
                    <code>{rule.badCode}</code>
                  </pre>
                </div>

                <div className="overflow-hidden rounded-[12px] bg-[#248A3D]/[0.04] dark:bg-[#30D158]/[0.08] ring-1 ring-[#248A3D]/[0.14] dark:ring-[#30D158]/[0.18]">
                  <div className="border-b border-[#248A3D]/[0.10] dark:border-[#30D158]/[0.15] px-3.5 py-2 text-[12px] font-medium text-[#248A3D] dark:text-[#30D158]">
                    Cupertino Craft 规范写法
                  </div>
                  <pre className="overflow-x-auto p-3.5 font-mono text-[12px] leading-[1.6] text-[#1D1D1F]/85 dark:text-[#F5F5F7]/85">
                    <code>{rule.goodCode}</code>
                  </pre>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
