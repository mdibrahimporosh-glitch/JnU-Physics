import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface MathBlockProps {
  latex: string;
  className?: string;
}

function renderLatexSafe(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    // Offline CSS stacked-fraction fallback if KaTeX ever throws
    const escaped = expr
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return escaped.replace(
      /\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g,
      '<span class="math-fallback-frac"><span class="num">$1</span><span class="den">$2</span></span>'
    );
  }
}

interface Token {
  type: 'text' | 'bold' | 'inline-math' | 'display-math';
  value: string;
}

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  // Matches $$...$$, $...$, or **...**
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$|\*\*[^*]+?\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      tokens.push({ type: 'display-math', value: raw.slice(2, -2) });
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      tokens.push({ type: 'inline-math', value: raw.slice(1, -1) });
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ type: 'bold', value: raw.slice(2, -2) });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', value: input.slice(lastIndex) });
  }

  return tokens;
}

export const MathText: React.FC<MathTextProps> = React.memo(({ text, className }) => {
  const tokens = useMemo(() => tokenize(text), [text]);

  return (
    <span className={className}>
      {tokens.map((tok, idx) => {
        if (tok.type === 'inline-math') {
          const html = renderLatexSafe(tok.value, false);
          return (
            <span
              key={idx}
              className="inline-block align-baseline mx-[1px]"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        if (tok.type === 'display-math') {
          const html = renderLatexSafe(tok.value, true);
          return (
            <span
              key={idx}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        if (tok.type === 'bold') {
          return (
            <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
              <MathText text={tok.value} />
            </strong>
          );
        }
        return <React.Fragment key={idx}>{tok.value}</React.Fragment>;
      })}
    </span>
  );
});

MathText.displayName = 'MathText';

export const MathBlock: React.FC<MathBlockProps> = React.memo(({ latex, className }) => {
  const html = useMemo(() => renderLatexSafe(latex, true), [latex]);
  return (
    <div
      className={`overflow-x-auto py-1 text-slate-900 dark:text-slate-100 ${className ?? ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

MathBlock.displayName = 'MathBlock';
