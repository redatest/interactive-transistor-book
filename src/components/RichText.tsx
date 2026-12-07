import React from 'react';
import katex from 'katex';

/**
 * Lightweight renderer for course text.
 *
 * Supported syntax (kept deliberately small so the data files stay readable):
 *  - Inline math:   $V_{CC} = 9\,\text{V}$
 *  - Display math:  a line that is exactly $$ ... $$
 *  - Bold:          **concept clé**
 *  - Headings:      "## Titre" (section) and "### Sous-titre" (sub-section), on their own line
 *  - Lists:         lines starting with "- " (bullets) or "1. " (numbered steps)
 *  - Callouts:      [Note pédagogique : ...] and [Schéma à insérer : ...]
 *  - Paragraphs:    separated by a blank line ("\n\n")
 */

function renderMath(tex: string, display: boolean, key: React.Key) {
  const html = katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore', output: 'html' });
  if (display) {
    return <div key={key} dir="ltr" className="rt-math-display my-2 overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return <span key={key} dir="ltr" className="rt-math" dangerouslySetInnerHTML={{ __html: html }} />;
}

const CALLOUT_PREFIXES: { prefix: RegExp; kind: 'note' | 'schema' }[] = [
  { prefix: /^\[(Note pédagogique|ملاحظة تربوية|Teaching note)\s*:\s*/, kind: 'note' },
  { prefix: /^\[(Schéma à insérer|مخطط للإدراج|Diagram to insert)\s*:\s*/, kind: 'schema' },
];

/** Finds the index of the bracket closing a callout, ignoring brackets inside $...$. */
function findCalloutEnd(s: string, start: number): number {
  let depth = 0;
  let inMath = false;
  for (let i = start; i < s.length; i++) {
    const c = s[i];
    if (c === '$') inMath = !inMath;
    if (inMath) continue;
    if (c === '[') depth++;
    else if (c === ']') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function Callout({ kind, label, children }: { kind: 'note' | 'schema'; label: string; children: React.ReactNode }) {
  if (kind === 'note') {
    return (
      <span className="rt-note block my-2 rounded-lg border-s-4 border-sky-500 bg-sky-50 dark:bg-sky-950/30 px-3 py-2 text-[0.95em] text-sky-950 dark:text-sky-100">
        <span className="font-semibold">{label} : </span>
        {children}
      </span>
    );
  }
  return (
    <span className="rt-schema block my-2 rounded-lg border-2 border-dashed border-stone-400 dark:border-stone-600 bg-stone-50 dark:bg-stone-900/50 px-3 py-2 text-[0.95em] text-stone-700 dark:text-stone-300">
      <span className="font-semibold">📐 {label} : </span>
      {children}
    </span>
  );
}

/** Renders inline syntax: math, bold and callouts. */
export function renderInline(text: string, keyPrefix = 'i'): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let buf = '';
  let k = 0;
  const flush = () => {
    if (buf) out.push(buf);
    buf = '';
  };
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    // Callouts
    if (c === '[') {
      const rest = text.slice(i);
      const callout = CALLOUT_PREFIXES.find((p) => p.prefix.test(rest));
      if (callout) {
        const end = findCalloutEnd(text, i);
        if (end > 0) {
          flush();
          const label = (rest.match(callout.prefix) as RegExpMatchArray)[1];
          const inner = rest.replace(callout.prefix, '');
          const innerText = inner.slice(0, end - i - (rest.length - inner.length));
          out.push(
            <Callout key={`${keyPrefix}-c${k++}`} kind={callout.kind} label={label}>
              {renderInline(innerText, `${keyPrefix}-c${k}`)}
            </Callout>
          );
          i = end + 1;
          continue;
        }
      }
    }
    // Math
    if (c === '$' && text[i + 1] !== '$') {
      const end = text.indexOf('$', i + 1);
      if (end > i + 1) {
        flush();
        out.push(renderMath(text.slice(i + 1, end), false, `${keyPrefix}-m${k++}`));
        i = end + 1;
        continue;
      }
    }
    // Bold
    if (c === '*' && text[i + 1] === '*') {
      const end = text.indexOf('**', i + 2);
      if (end > i + 2) {
        flush();
        out.push(
          <strong key={`${keyPrefix}-b${k++}`} className="font-semibold text-stone-900 dark:text-stone-50">
            {renderInline(text.slice(i + 2, end), `${keyPrefix}-b${k}`)}
          </strong>
        );
        i = end + 2;
        continue;
      }
    }
    buf += c;
    i++;
  }
  flush();
  return out;
}

type Block =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'math'; tex: string };

function parseBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  const lines = text.split('\n');
  let para: string[] = [];
  const flushPara = () => {
    if (para.length) blocks.push({ type: 'p', text: para.join(' ') });
    para = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushPara();
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^\$\$(.+)\$\$$/))) {
      flushPara();
      blocks.push({ type: 'math', tex: m[1] });
    } else if ((m = line.match(/^###\s+(.*)$/))) {
      flushPara();
      blocks.push({ type: 'h3', text: m[1] });
    } else if ((m = line.match(/^##\s+(.*)$/))) {
      flushPara();
      blocks.push({ type: 'h2', text: m[1] });
    } else if ((m = line.match(/^[-•]\s+(.*)$/))) {
      flushPara();
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'ul') last.items.push(m[1]);
      else blocks.push({ type: 'ul', items: [m[1]] });
    } else if ((m = line.match(/^\d+[.)]\s+(.*)$/))) {
      flushPara();
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'ol') last.items.push(m[1]);
      else blocks.push({ type: 'ol', items: [m[1]] });
    } else {
      para.push(line);
    }
  }
  flushPara();
  return blocks;
}

interface RichTextProps {
  text: string;
  /** Inline mode: no block structure, safe inside <span>, <button>, <p>. */
  inline?: boolean;
  className?: string;
}

export const RichText: React.FC<RichTextProps> = ({ text, inline, className }) => {
  if (inline) {
    return <span className={className}>{renderInline(text.replace(/\n+/g, ' '))}</span>;
  }
  const blocks = parseBlocks(text);
  return (
    <div className={`rt space-y-2 ${className ?? ''}`}>
      {blocks.map((b, idx) => {
        const key = `b${idx}`;
        switch (b.type) {
          case 'h2':
            return (
              <h3 key={key} className="rt-h2 text-[1.08em] font-bold text-stone-900 dark:text-stone-50 pt-1">
                {renderInline(b.text, key)}
              </h3>
            );
          case 'h3':
            return (
              <h4 key={key} className="rt-h3 text-[1em] font-semibold text-stone-800 dark:text-stone-100 pt-0.5">
                {renderInline(b.text, key)}
              </h4>
            );
          case 'ul':
            return (
              <ul key={key} className="list-disc ps-5 space-y-1">
                {b.items.map((it, j) => (
                  <li key={j}>{renderInline(it, `${key}-${j}`)}</li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={key} className="list-decimal ps-5 space-y-1">
                {b.items.map((it, j) => (
                  <li key={j}>{renderInline(it, `${key}-${j}`)}</li>
                ))}
              </ol>
            );
          case 'math':
            return renderMath(b.tex, true, key);
          default:
            return <p key={key}>{renderInline(b.text, key)}</p>;
        }
      })}
    </div>
  );
};

export default RichText;
