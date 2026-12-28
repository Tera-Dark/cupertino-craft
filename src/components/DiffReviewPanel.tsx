import React, { useState } from 'react';
import { MessageSquarePlus } from 'lucide-react';
import type { DiffFile, InlineComment } from '../data/codexWorkspaceData';

interface DiffReviewPanelProps {
  diffs: DiffFile[];
  comments: InlineComment[];
  onAddComment: (file: string, lineNo: number, text: string) => void;
  onDiscard: () => void;
  onCommit: () => void;
  committed: boolean;
}

export function DiffReviewPanel({
  diffs,
  comments,
  onAddComment,
  onDiscard,
  onCommit,
  committed,
}: DiffReviewPanelProps) {
  const [selectedFile, setSelectedFile] = useState<string>(diffs[0]?.path ?? '');
  const [commentTarget, setCommentTarget] = useState<{ file: string; lineNo: number } | null>(null);
  const [commentDraft, setCommentDraft] = useState('');

  const activeDiff = diffs.find((d) => d.path === selectedFile) ?? diffs[0];
  const totalAdd = diffs.reduce((sum, d) => sum + d.added, 0);
  const totalDel = diffs.reduce((sum, d) => sum + d.removed, 0);

  const submitComment = () => {
    if (!commentTarget || !commentDraft.trim()) return;
    onAddComment(commentTarget.file, commentTarget.lineNo, commentDraft.trim());
    setCommentDraft('');
    setCommentTarget(null);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] overflow-hidden rounded-[12px] border border-[var(--cx-border)] bg-[var(--cx-surface)]">
      {/* Left Changed Files Tree */}
      <div className="flex flex-col justify-between border-b md:border-b-0 md:border-r border-[var(--cx-border)] bg-[var(--cx-tray)] p-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1.5 text-[12px]">
            <span className="font-medium text-[var(--cx-fg)]">变更文件</span>
            <span className="cx-code text-[11px]">
              <span className="text-[var(--cx-diff-add-fg)]">+{totalAdd}</span>{' '}
              <span className="text-[var(--cx-diff-del-fg)]">-{totalDel}</span>
            </span>
          </div>

          <div className="space-y-0.5">
            {diffs.map((file) => {
              const active = activeDiff?.path === file.path;
              const badgeColor =
                file.status === 'A'
                  ? 'text-[var(--cx-diff-add-fg)]'
                  : file.status === 'D'
                    ? 'text-[var(--cx-diff-del-fg)]'
                    : 'text-[var(--cx-warn)]';
              return (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => setSelectedFile(file.path)}
                  className={`flex w-full items-center justify-between gap-2 rounded-[7px] px-2 py-1.5 text-left cx-code text-[11.5px] transition-colors duration-100 ${
                    active
                      ? 'bg-[var(--cx-surface)] font-medium text-[var(--cx-fg)] shadow-[var(--cx-canvas-shadow)]'
                      : 'text-[var(--cx-muted)] hover:bg-[var(--cx-hover)]'
                  }`}
                >
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span className={`font-semibold ${badgeColor}`}>{file.status}</span>
                    <span className="truncate">{file.path}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-1.5 pt-3 border-t border-[var(--cx-border)]">
          <button
            type="button"
            onClick={onDiscard}
            className="cx-pressable flex-1 rounded-[7px] border border-[var(--cx-border)] bg-[var(--cx-surface)] px-2.5 py-1.5 text-[11.5px] text-[var(--cx-muted)] hover:text-[var(--cx-fg)] whitespace-nowrap"
          >
            丢弃
          </button>
          <button
            type="button"
            disabled={committed || diffs.length === 0}
            onClick={onCommit}
            className="cx-pressable flex-1 rounded-[7px] bg-[var(--cx-action-bg)] px-2.5 py-1.5 text-[11.5px] font-medium text-[var(--cx-action-fg)] disabled:opacity-40 whitespace-nowrap"
          >
            {committed ? '已提交' : '提交'}
          </button>
        </div>
      </div>

      {/* Right Line-Level Unified Diff (Content Layer — 100% Opaque) */}
      <div className="min-w-0 bg-[var(--cx-surface)]">
        {activeDiff ? (
          <>
            <div className="flex items-center justify-between border-b border-[var(--cx-border)] px-3.5 py-2 cx-code text-[11.5px] text-[var(--cx-muted)]">
              <span className="truncate">{activeDiff.path}</span>
              <span className="text-[var(--cx-subtle)]">悬停行首点击批注</span>
            </div>
            <div className="cx-code text-[12px] leading-[1.7] py-1">
              {activeDiff.lines.map((line, i) => {
                const bg =
                  line.type === 'add'
                    ? 'bg-[var(--cx-diff-add-bg)] text-[var(--cx-diff-add-fg)]'
                    : line.type === 'del'
                      ? 'bg-[var(--cx-diff-del-bg)] text-[var(--cx-diff-del-fg)]'
                      : 'text-[var(--cx-muted)]';
                const lineComments = comments.filter(
                  (c) => c.file === activeDiff.path && c.lineNo === line.lineNo
                );
                const isCommenting =
                  commentTarget?.file === activeDiff.path && commentTarget.lineNo === line.lineNo;

                return (
                  <React.Fragment key={`${line.lineNo}-${i}`}>
                    <div className={`group flex items-start px-2.5 py-0.5 ${bg}`}>
                      <button
                        type="button"
                        onClick={() => setCommentTarget({ file: activeDiff.path, lineNo: line.lineNo })}
                        title="在此行添加内联评论"
                        className="mr-1.5 mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded text-[var(--cx-muted)] opacity-0 group-hover:opacity-100 hover:bg-[var(--cx-active)]"
                      >
                        <MessageSquarePlus className="h-3 w-3" strokeWidth={1.75} />
                      </button>
                      <span className="w-6 shrink-0 select-none text-[11px] opacity-60">
                        {line.lineNo}
                      </span>
                      <span className="whitespace-pre-wrap break-all">{line.text}</span>
                    </div>

                    {lineComments.map((c) => (
                      <div
                        key={c.id}
                        className="border-y border-[var(--cx-border)] bg-[var(--cx-tray)] px-4 py-2 text-[12px] text-[var(--cx-fg)]"
                      >
                        <span className="mr-1.5 font-medium text-[var(--cx-muted)]">内联审阅：</span>
                        {c.text}
                      </div>
                    ))}

                    {isCommenting && (
                      <div className="border-y border-[var(--cx-border)] bg-[var(--cx-tray)] p-3 space-y-2">
                        <input
                          type="text"
                          value={commentDraft}
                          onChange={(e) => setCommentDraft(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.nativeEvent.isComposing) submitComment();
                            if (e.key === 'Escape') setCommentTarget(null);
                          }}
                          placeholder={`批注 ${activeDiff.path}:${line.lineNo}，按回车提交...`}
                          autoFocus
                          className="w-full rounded-[7px] border border-[var(--cx-border-strong)] bg-[var(--cx-surface)] px-2.5 py-1.5 text-[12px] text-[var(--cx-fg)] focus:outline-none"
                        />
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setCommentTarget(null)}
                            className="rounded-[6px] px-2.5 py-1 text-[11.5px] text-[var(--cx-muted)] hover:bg-[var(--cx-hover)]"
                          >
                            取消
                          </button>
                          <button
                            type="button"
                            onClick={submitComment}
                            className="rounded-[6px] bg-[var(--cx-action-bg)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--cx-action-fg)]"
                          >
                            添加批注
                          </button>
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </>
        ) : (
          <div className="py-12 text-center text-[13px] text-[var(--cx-muted)]">
            已模拟清空变更——点击顶部 HUD 中的「撤销」即可无损恢复。
          </div>
        )}
      </div>
    </div>
  );
}
