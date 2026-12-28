import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';

interface MarkdownRendererProps {
  content: string;
  language?: 'markdown' | 'css' | 'javascript' | 'json';
}

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https:\/\/[^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={match.index} className="font-semibold text-[var(--cx-fg)]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={match.index}
          className="mx-0.5 rounded-[5px] bg-[var(--cx-elevated)] px-1.5 py-0.5 cx-code text-[12px] text-[var(--cx-fg)]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[')) {
      const lm = /^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/.exec(token);
      if (lm) {
        nodes.push(
          <a
            key={match.index}
            href={lm[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[var(--cx-border-strong)] underline-offset-2 text-[var(--cx-fg)] hover:opacity-80"
          >
            {lm[1]}
          </a>
        );
      }
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await copyToClipboard(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-4 overflow-hidden rounded-[8px] border border-[var(--cx-border)] bg-[var(--cx-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--cx-border)] px-3.5 py-1.5">
        <span className="cx-code text-[11.5px] text-[var(--cx-subtle)]">{lang || 'text'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-[11.5px] text-[var(--cx-muted)] hover:bg-[var(--cx-hover)] hover:text-[var(--cx-fg)] transition-colors duration-100"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[var(--cx-diff-add-fg)]" strokeWidth={1.75} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" strokeWidth={1.75} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 cx-code text-[12px] leading-[1.65] text-[var(--cx-fg)]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function MarkdownRenderer({ content, language = 'markdown' }: MarkdownRendererProps) {
  if (language !== 'markdown') {
    return <CodeBlock code={content.trim()} lang={language} />;
  }

  let body = content.trim();
  let frontmatter: string | null = null;
  if (body.startsWith('---\n')) {
    const endIdx = body.indexOf('\n---', 4);
    if (endIdx !== -1) {
      frontmatter = body.slice(4, endIdx).trim();
      body = body.slice(endIdx + 4).trim();
    }
  }

  const lines = body.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(<CodeBlock key={`code-${i}`} code={codeLines.join('\n')} lang={lang} />);
      i++;
      continue;
    }
    if (line.trim() === '---') {
      elements.push(<hr key={`hr-${i}`} className="my-6 border-t border-[var(--cx-border)]" />);
      i++;
      continue;
    }
    if (line.startsWith('# ')) {
      elements.push(
        <h1 key={`h1-${i}`} className="mt-1 mb-3 text-[22px] font-semibold tracking-[-0.02em] text-[var(--cx-fg)]">
          {renderInline(line.slice(2))}
        </h1>
      );
      i++;
      continue;
    }
    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={`h2-${i}`} className="mt-7 mb-2.5 text-[16.5px] font-semibold tracking-[-0.015em] text-[var(--cx-fg)]">
          {renderInline(line.slice(3))}
        </h2>
      );
      i++;
      continue;
    }
    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={`h3-${i}`} className="mt-5 mb-2 text-[14.5px] font-semibold text-[var(--cx-fg)]">
          {renderInline(line.slice(4))}
        </h3>
      );
      i++;
      continue;
    }
    if (line.startsWith('> ')) {
      const q: string[] = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        q.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <div key={`q-${i}`} className="my-4 rounded-[8px] border border-[var(--cx-border)] bg-[var(--cx-sidebar)] px-4 py-3 text-[13.5px] leading-[1.6] text-[var(--cx-fg)]">
          {q.map((ql, idx) => (
            <p key={idx} className={idx > 0 ? 'mt-1' : ''}>{renderInline(ql)}</p>
          ))}
        </div>
      );
      continue;
    }
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
      const parseRow = (row: string) =>
        row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      const headers = parseRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
        rows.push(parseRow(lines[i]));
        i++;
      }
      elements.push(
        <div key={`tbl-${i}`} className="my-4 overflow-x-auto rounded-[8px] border border-[var(--cx-border)]">
          <table className="w-full border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[var(--cx-border)] bg-[var(--cx-sidebar)]">
                {headers.map((h, hi) => (
                  <th key={hi} className="px-3.5 py-2 font-semibold text-[var(--cx-fg)] whitespace-nowrap">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--cx-border)]">
              {rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((cell, ci) => (
                    <td key={ci} className="px-3.5 py-2 text-[var(--cx-muted)] align-top leading-[1.55]">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-3 space-y-1.5 pl-5 list-disc text-[13.5px] leading-[1.6] text-[var(--cx-muted)]">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`} className="my-3 space-y-1.5 pl-5 list-decimal text-[13.5px] leading-[1.6] text-[var(--cx-muted)]">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }
    if (line.trim() === '') {
      i++;
      continue;
    }
    const para: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].startsWith('#') &&
      !lines[i].startsWith('> ') &&
      !lines[i].trim().startsWith('```') &&
      lines[i].trim() !== '---' &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      para.push(lines[i]);
      i++;
    }
    elements.push(
      <p key={`p-${i}`} className="my-2.5 text-[14px] leading-[1.65] text-[var(--cx-muted)]">
        {renderInline(para.join(' '))}
      </p>
    );
  }

  return (
    <article className="max-w-[74ch]">
      {frontmatter && (
        <div className="mb-4 rounded-[8px] border border-[var(--cx-border)] bg-[var(--cx-sidebar)] p-3">
          <div className="mb-1 cx-code text-[11px] text-[var(--cx-subtle)]">YAML Frontmatter</div>
          <pre className="overflow-x-auto cx-code text-[11.5px] leading-[1.55] text-[var(--cx-muted)]">
            {frontmatter}
          </pre>
        </div>
      )}
      {elements}
    </article>
  );
}
