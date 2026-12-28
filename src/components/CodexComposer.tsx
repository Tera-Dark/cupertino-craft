import React, { useState } from 'react';
import { ArrowUp, Folder, Laptop, Mic, Plus, ShieldCheck } from 'lucide-react';

interface CodexComposerProps {
  project: string;
  branch?: string;
  env: 'Local' | 'Worktree';
  onCycleProject: () => void;
  onChangeEnv: (env: 'Local' | 'Worktree') => void;
  onSend: (text: string, meta: { model: string; effort: string; approval: string }) => void;
}

export function CodexComposer({
  project,
  branch,
  env,
  onCycleProject,
  onChangeEnv,
  onSend,
}: CodexComposerProps) {
  const [text, setText] = useState('');
  const [model, setModel] = useState('GPT-5.4');
  const [effort, setEffort] = useState<'低' | '中' | '高'>('高');
  const [approval, setApproval] = useState<'仅建议' | '自动编辑' | '完全访问'>('完全访问');

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed, { model, effort, approval });
    setText('');
  };

  const isFullAccess = approval === '完全访问';

  return (
    <div className="mx-auto w-full max-w-[740px] px-4 pb-5 pt-2">
      {/* Upper Context Tray — Codex × Apple Dual-Layer Signature Element */}
      <div className="mx-3.5 flex items-center justify-between gap-3 rounded-t-[var(--cx-radius-tray)] border border-b-0 border-[var(--cx-border)] bg-[var(--cx-tray)] px-3.5 py-2 text-[12px] text-[var(--cx-muted)]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => onChangeEnv(env === 'Local' ? 'Worktree' : 'Local')}
            className="inline-flex items-center gap-1.5 rounded-[6px] px-1.5 py-0.5 hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)] transition-colors duration-100 whitespace-nowrap"
            title="点击切换本地目录与 Git Worktree 隔离环境"
          >
            <Laptop className="h-3.5 w-3.5 shrink-0" strokeWidth={1.65} />
            <span>{env === 'Local' ? '此计算机' : 'Worktree 隔离'}</span>
          </button>

          <button
            type="button"
            onClick={onCycleProject}
            className="inline-flex items-center gap-1.5 rounded-[6px] px-1.5 py-0.5 hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)] transition-colors duration-100 min-w-0"
            title="点击切换工作区项目"
          >
            <Folder className="h-3.5 w-3.5 shrink-0" strokeWidth={1.65} />
            <span className="truncate font-medium text-[var(--cx-fg)]">{project}</span>
          </button>
        </div>

        {branch && (
          <span className="cx-code hidden sm:inline-block truncate text-[11px] text-[var(--cx-subtle)]">
            {branch}
          </span>
        )}
      </div>

      {/* Lower Elevated Input Card */}
      <div className="cx-pack-rim rounded-[var(--cx-radius-composer)] border border-[var(--cx-border-strong)] bg-[var(--cx-surface)] px-4 pb-3 pt-3.5 shadow-[var(--cx-composer-shadow)]">
        <textarea
          rows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder="随心输入（支持 @文件 挂载，或运行 /craft review / /craft audit）"
          className="w-full resize-none bg-transparent text-[14px] leading-[1.55] text-[var(--cx-fg)] placeholder:text-[var(--cx-subtle)] focus:outline-none"
        />

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          {/* Left: Attach + Semantic Permission Pill */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setText((t) => (t ? `${t} @src/index.css` : '@src/index.css '))}
              aria-label="附加文件上下文"
              title="挂载文件上下文 (@file)"
              className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--cx-muted)] hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)] transition-colors duration-100"
            >
              <Plus className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() =>
                setApproval((prev) =>
                  prev === '完全访问' ? '自动编辑' : prev === '自动编辑' ? '仅建议' : '完全访问'
                )
              }
              title="点击切换权限策略"
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12.5px] font-medium transition-colors duration-100 whitespace-nowrap ${
                isFullAccess
                  ? 'text-[var(--cx-warn)] hover:bg-[var(--cx-warn-soft)]'
                  : 'text-[var(--cx-muted)] hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{approval}</span>
            </button>
          </div>

          {/* Right: Model + Reasoning + Voice + Circular Send */}
          <div className="flex items-center gap-1.5">
            <select
              aria-label="选择模型"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="rounded-[7px] bg-transparent px-1.5 py-1 text-[12.5px] text-[var(--cx-muted)] hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)] transition-colors duration-100"
            >
              <option value="GPT-5.4" className="bg-[var(--cx-surface)] text-[var(--cx-fg)]">
                GPT-5.4
              </option>
              <option value="GPT-5.4-Codex" className="bg-[var(--cx-surface)] text-[var(--cx-fg)]">
                GPT-5.4-Codex
              </option>
              <option value="GPT-5.4-Mini" className="bg-[var(--cx-surface)] text-[var(--cx-fg)]">
                GPT-5.4-Mini
              </option>
            </select>

            <button
              type="button"
              onClick={() => setEffort((prev) => (prev === '低' ? '中' : prev === '中' ? '高' : '低'))}
              title="点击切换推理深度"
              className="rounded-[7px] px-1.5 py-1 text-[12.5px] text-[var(--cx-muted)] hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)] transition-colors duration-100 whitespace-nowrap"
            >
              {effort}
            </button>

            <button
              type="button"
              onClick={() => setText('/craft review 请按双人格透镜评审当前工作台界面')}
              aria-label="填充快捷评审指令"
              title="一键填入 /craft review 指令"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--cx-muted)] hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)] transition-colors duration-100"
            >
              <Mic className="h-4 w-4" strokeWidth={1.65} />
            </button>

            <button
              type="button"
              disabled={!text.trim()}
              onClick={submit}
              aria-label="发送指令"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--cx-action-bg)] text-[var(--cx-action-fg)] disabled:opacity-25 transition-opacity duration-100"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={2.1} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
