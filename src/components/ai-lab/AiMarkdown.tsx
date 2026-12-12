import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Hiển thị Markdown do AI trả về dưới dạng phần tử React (không dùng innerHTML,
 * nên an toàn với nội dung lạ). Hỗ trợ tiêu đề, danh sách, bảng, khối mã,
 * trích dẫn, chữ đậm/nghiêng, `code`, liên kết và số nguồn [1] trỏ tới `sources`.
 */
export interface AiMarkdownSource {
  title: string;
  url: string;
}

interface Props {
  text: string;
  sources?: AiMarkdownSource[];
  className?: string;
}

const isSafeHref = (href: string) => /^(https?:\/\/|\/(?!\/)|mailto:)/i.test(href);

function renderInline(text: string, sources: AiMarkdownSource[] | undefined, keyBase: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|\[\d{1,2}(?:\s*,\s*\d{1,2})*\]|\*[^*\s][^*]*\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyBase}-${i++}`;
    if (tok.startsWith('**') || tok.startsWith('__')) {
      out.push(<strong key={key} className="font-bold text-ink-900">{renderInline(tok.slice(2, -2), sources, key)}</strong>);
    } else if (tok.startsWith('`')) {
      out.push(<code key={key} className="px-1 py-0.5 rounded bg-slate-200/70 text-[0.9em] font-mono">{tok.slice(1, -1)}</code>);
    } else if (/^\[\d/.test(tok)) {
      const nums = tok.slice(1, -1).split(',').map((n) => parseInt(n.trim(), 10));
      out.push(
        <span key={key} className="whitespace-nowrap">
          {nums.map((n, j) => {
            const src = sources?.[n - 1];
            if (!src) return <sup key={j} className="text-ink-500">[{n}]</sup>;
            return (
              <Link
                key={j}
                to={src.url}
                title={src.title}
                className="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 mx-0.5 rounded-md bg-brand-100 text-brand-700 text-[10px] font-extrabold align-text-top hover:bg-brand-600 hover:text-white"
              >
                {n}
              </Link>
            );
          })}
        </span>,
      );
    } else if (tok.startsWith('[')) {
      const mm = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(tok);
      if (mm && isSafeHref(mm[2])) {
        const href = mm[2];
        out.push(
          href.startsWith('/') ? (
            <Link key={key} to={href} className="text-brand-600 font-semibold hover:underline">{mm[1]}</Link>
          ) : (
            <a key={key} href={href} target="_blank" rel="noopener noreferrer nofollow" className="text-brand-600 font-semibold hover:underline">
              {mm[1]}
            </a>
          ),
        );
      } else {
        out.push(mm ? mm[1] : tok);
      }
    } else {
      out.push(<em key={key}>{renderInline(tok.slice(1, -1), sources, key)}</em>);
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());

export const AiMarkdown: React.FC<Props> = ({ text, sources, className = '' }) => {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let k = 0;
  const inl = (t: string) => renderInline(t, sources, `b${k}`);

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Khối mã
    if (trimmed.startsWith('```')) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) buf.push(lines[i++]);
      i++;
      blocks.push(
        <pre key={k++} className="p-3 rounded-xl bg-ink-900 text-slate-100 text-xs font-mono overflow-x-auto whitespace-pre-wrap">
          {buf.join('\n')}
        </pre>,
      );
      continue;
    }

    // Tiêu đề
    const h = /^(#{1,6})\s+(.*)$/.exec(trimmed);
    if (h) {
      const level = h[1].length;
      const cls =
        level <= 2
          ? 'text-base sm:text-lg font-extrabold text-ink-900 mt-4'
          : level === 3
            ? 'text-sm sm:text-base font-extrabold text-ink-900 mt-3'
            : 'text-sm font-bold text-ink-900 mt-2';
      blocks.push(<p key={k++} className={cls}>{inl(h[2].replace(/#+$/, '').trim())}</p>);
      i++;
      continue;
    }

    // Đường kẻ
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(<hr key={k++} className="border-slate-200 my-2" />);
      i++;
      continue;
    }

    // Bảng
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|?\s*:?-{2,}/.test(lines[i + 1].trim())) {
      const head = splitRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(splitRow(lines[i++]));
      blocks.push(
        <div key={k++} className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-xs sm:text-[13px] border-collapse">
            <thead className="bg-slate-100">
              <tr>
                {head.map((c, j) => (
                  <th key={j} className="text-left font-bold text-ink-900 px-3 py-2 border-b border-slate-200">{inl(c)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri} className="odd:bg-white even:bg-slate-50/70 align-top">
                  {r.map((c, j) => (
                    <td key={j} className="px-3 py-2 border-b border-slate-100">{inl(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Trích dẫn
    if (trimmed.startsWith('>')) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) buf.push(lines[i++].trim().replace(/^>\s?/, ''));
      blocks.push(
        <blockquote key={k++} className="border-l-4 border-brand-300 bg-brand-50/60 pl-3 py-2 pr-2 rounded-r-lg text-ink-700">
          {inl(buf.join(' '))}
        </blockquote>,
      );
      continue;
    }

    // Danh sách
    const listRe = /^(\s*)([-*+•]|\d+[.)])\s+(.*)$/;
    if (listRe.test(line)) {
      const ordered = /^\s*\d/.test(line);
      const items: { depth: number; text: string }[] = [];
      while (i < lines.length) {
        const lm = listRe.exec(lines[i]);
        if (lm) {
          items.push({ depth: lm[1].length >= 2 ? 1 : 0, text: lm[3] });
          i++;
        } else if (lines[i].trim() && /^\s{2,}/.test(lines[i]) && items.length) {
          items[items.length - 1].text += ` ${lines[i].trim()}`;
          i++;
        } else break;
      }
      const ListTag = ordered ? 'ol' : 'ul';
      blocks.push(
        <ListTag key={k++} className={`${ordered ? 'list-decimal' : 'list-disc'} pl-5 space-y-1 marker:text-brand-600`}>
          {items.map((it, j) => (
            <li key={j} className={it.depth ? 'ml-4 list-[circle]' : ''}>
              {inl(it.text)}
            </li>
          ))}
        </ListTag>,
      );
      continue;
    }

    // Đoạn văn
    const buf: string[] = [lines[i++].trim()];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6}\s|```|>|\|)/.test(lines[i].trim()) &&
      !listRe.test(lines[i])
    ) {
      buf.push(lines[i++].trim());
    }
    blocks.push(<p key={k++}>{inl(buf.join(' '))}</p>);
  }

  return <div className={`space-y-2.5 leading-relaxed ${className}`}>{blocks}</div>;
};
