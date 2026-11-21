import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';

interface MarkdownRendererProps {
  content: string;
  language?: 'markdown' | 'css';
}

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https:\/\/[^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong
          key={match.index}
          className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
        >
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={match.index}
          className="mx-0.5 rounded-[6px] bg-black/[0.05] dark:bg-white/[0.09] px-1.5 py-0.5 font-mono text-[12.5px] text-[#1D1D1F] dark:text-[#F5F5F7]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/.exec(token);
      if (linkMatch) {
        nodes.push(
          <a
            key={match.index}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#0071E3] hover:underline dark:text-[#64D2FF]"
          >
            {linkMatch[1]}
          </a>
        );
      }
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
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
    <div className="my-5 overflow-hidden rounded-[12px] bg-[#F5F5F7] dark:bg-[#111113] ring-1 ring-black/[0.06] dark:ring-white/[0.08]">
      <div className="flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.08] px-4 py-2">
        <span className="font-mono text-[11.5px] text-black/45 dark:text-white/45">
          {lang || 'text'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-[6px] px-2 py-1 text-[12px] font-medium text-black/60 hover:bg-black/[0.05] hover:text-black dark:text-white/60 dark:hover:bg-white/[0.08] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#248A3D] dark:text-[#30D158]" strokeWidth={1.75} />
              <span>已复制</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>复制</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.65] text-[#1D1D1F] dark:text-[#E5E5EA]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function MarkdownRenderer({ content, language = 'markdown' }: MarkdownRendererProps) {
  if (language === 'css') {
    return <CodeBlock code={content.trim()} lang="css" />;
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

    // Code fence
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

    // Horizontal rule
    if (line.trim() === '---') {
      elements.push(
        <hr key={`hr-${i}`} className="my-7 border-t border-black/[0.08] dark:border-white/[0.10]" />
      );
      i++;
      continue;
    }

    // Headings
    if (line.startsWith('# ')) {
      elements.push(
        <h1
          key={`h1-${i}`}
          className="mt-1 mb-4 text-[26px] sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]"
        >
          {renderInline(line.slice(2))}
        </h1>
      );
      i++;
      continue;
    }
    if (line.startsWith('## ')) {
      elements.push(
        <h2
          key={`h2-${i}`}
          className="mt-8 mb-3 text-[19px] font-semibold leading-[1.3] tracking-[-0.018em] text-[#1D1D1F] dark:text-[#F5F5F7]"
        >
          {renderInline(line.slice(3))}
        </h2>
      );
      i++;
      continue;
    }
    if (line.startsWith('### ')) {
      elements.push(
        <h3
          key={`h3-${i}`}
          className="mt-6 mb-2.5 text-[16px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#1D1D1F] dark:text-[#F5F5F7]"
        >
          {renderInline(line.slice(4))}
        </h3>
      );
      i++;
      continue;
    }

    // Blockquote (Apple soft tinted callout, no thick left border)
    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <div
          key={`quote-${i}`}
          className="my-5 rounded-[12px] bg-[#0071E3]/[0.06] dark:bg-[#0A84FF]/[0.12] px-4 py-3.5 text-[14.5px] leading-[1.6] text-[#1D1D1F]/90 dark:text-[#F5F5F7]/90"
        >
          {quoteLines.map((ql, idx) => (
            <p key={idx} className={idx > 0 ? 'mt-1.5' : ''}>
              {renderInline(ql)}
            </p>
          ))}
        </div>
      );
      continue;
    }

    // Markdown Table
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
      const parseRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = parseRow(line);
      i += 2; // skip header + divider
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
        rows.push(parseRow(lines[i]));
        i++;
      }

      elements.push(
        <div
          key={`table-${i}`}
          className="my-5 overflow-x-auto rounded-[12px] ring-1 ring-black/[0.08] dark:ring-white/[0.10]"
        >
          <table className="w-full border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-black/[0.08] dark:border-white/[0.10] bg-black/[0.025] dark:bg-white/[0.04]">
                {headers.map((h, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-4 py-2.5 font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap"
                  >
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
              {rows.map((r, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-black/[0.015] dark:hover:bg-white/[0.02] transition-colors"
                >
                  {r.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-2.5 leading-[1.55] text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80 align-top"
                    >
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

    // Unordered or Checklist
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-4 space-y-2 pl-5 list-disc marker:text-black/30 dark:marker:text-white/30">
          {items.map((item, idx) => {
            const isChecklist = item.startsWith('[ ] ') || item.startsWith('[x] ');
            if (isChecklist) {
              return (
                <li
                  key={idx}
                  className="list-none -ml-5 flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[#1D1D1F]/85 dark:text-[#F5F5F7]/85"
                >
                  <span className="mt-1 inline-block h-4 w-4 shrink-0 rounded-[4px] border border-black/20 dark:border-white/25" />
                  <span>{renderInline(item.slice(4))}</span>
                </li>
              );
            }
            return (
              <li
                key={idx}
                className="text-[14.5px] leading-[1.65] text-[#1D1D1F]/85 dark:text-[#F5F5F7]/85"
              >
                {renderInline(item)}
              </li>
            );
          })}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i++;
      }
      elements.push(
        <ol
          key={`ol-${i}`}
          className="my-4 space-y-2 pl-5 list-decimal marker:font-mono marker:text-[13px] marker:text-black/45 dark:marker:text-white/45"
        >
          {items.map((item, idx) => (
            <li
              key={idx}
              className="pl-1 text-[14.5px] leading-[1.65] text-[#1D1D1F]/85 dark:text-[#F5F5F7]/85"
            >
              {renderInline(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Empty line
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Paragraph
    const paraLines: string[] = [line];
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
      paraLines.push(lines[i]);
      i++;
    }
    elements.push(
      <p
        key={`p-${i}`}
        className="my-3 text-[15px] leading-[1.68] text-[#1D1D1F]/85 dark:text-[#F5F5F7]/85"
      >
        {renderInline(paraLines.join(' '))}
      </p>
    );
  }

  return (
    <article className="max-w-[74ch]">
      {frontmatter && (
        <div className="mb-6 rounded-[12px] bg-[#F5F5F7] dark:bg-[#111113] p-4 ring-1 ring-black/[0.06] dark:ring-white/[0.08]">
          <div className="mb-1.5 text-[11.5px] font-medium text-black/45 dark:text-white/45">
            YAML Frontmatter · Skill Metadata
          </div>
          <pre className="overflow-x-auto font-mono text-[12px] leading-[1.6] text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80">
            {frontmatter}
          </pre>
        </div>
      )}
      {elements}
    </article>
  );
}
