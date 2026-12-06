function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatInlineMarkdown(text: string, addDofollowLinks = false): string {
  // Preserve inline code spans before escaping/formatting surrounding text
  const codePlaceholders: string[] = [];
  let working = text.replace(/`([^`]+)`/g, (_m, code) => {
    const idx = codePlaceholders.length;
    codePlaceholders.push(`<code>${escapeHtml(code)}</code>`);
    return `@@CODE_${idx}@@`;
  });

  working = escapeHtml(working)
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, href) =>
      addDofollowLinks
        ? `<a href="${href}" rel="noopener noreferrer" target="_blank">${label}</a>`
        : `<a href="${href}">${label}</a>`
    )
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/~~(.+?)~~/g, '<del>$1</del>');

  return working.replace(/@@CODE_(\d+)@@/g, (_m, idx) => codePlaceholders[Number(idx)] ?? '');
}

/**
 * Convert GitHub-Flavored Markdown into block-structured HTML without wrapping headings, lists, code, or tables inside <p>.
 */
export function convertMarkdownToHtml(input: string, options?: { addDofollowLinks?: boolean }): string {
  const addDofollow = Boolean(options?.addDofollowLinks);
  const lines = input.replace(/\r\n/g, '\n').split('\n');
  const blocks: string[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code blocks
    const fenceMatch = trimmed.match(/^```([a-zA-Z0-9_-]*)\s*$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || 'plaintext';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push(`<pre><code class="language-${lang}">${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    // Headings (# to ######)
    const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      blocks.push(`<h${level}>${formatInlineMarkdown(headingMatch[2].trim(), addDofollow)}</h${level}>`);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push('<hr />');
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(`<blockquote>${formatInlineMarkdown(quoteLines.join(' '), addDofollow)}</blockquote>`);
      continue;
    }

    // GFM Tables
    if (
      trimmed.includes('|') &&
      i + 1 < lines.length &&
      /^\s*\|?(\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?\s*$/.test(lines[i + 1])
    ) {
      const parseCells = (rowLine: string) =>
        rowLine
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseCells(lines[i]);
      i += 2;
      const bodyRows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
        bodyRows.push(parseCells(lines[i]));
        i++;
      }

      const thead = `<thead><tr>${headers.map((h) => `<th>${formatInlineMarkdown(h, addDofollow)}</th>`).join('')}</tr></thead>`;
      const tbody = bodyRows.length
        ? `<tbody>${bodyRows
            .map((r) => `<tr>${r.map((c) => `<td>${formatInlineMarkdown(c, addDofollow)}</td>`).join('')}</tr>`)
            .join('')}</tbody>`
        : '';
      blocks.push(`<table>${thead}${tbody}</table>`);
      continue;
    }

    // Unordered or task list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        const itemText = lines[i].trim().replace(/^[-*+]\s+/, '');
        if (/^\[x\]\s+/i.test(itemText)) {
          items.push(`<li class="task-done"><input type="checkbox" checked disabled /> ${formatInlineMarkdown(itemText.replace(/^\[x\]\s+/i, ''), addDofollow)}</li>`);
        } else if (/^\[ \]\s+/.test(itemText)) {
          items.push(`<li class="task-pending"><input type="checkbox" disabled /> ${formatInlineMarkdown(itemText.replace(/^\[ \]\s+/, ''), addDofollow)}</li>`);
        } else {
          items.push(`<li>${formatInlineMarkdown(itemText, addDofollow)}</li>`);
        }
        i++;
      }
      blocks.push(`<ul>\n  ${items.join('\n  ')}\n</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const itemText = lines[i].trim().replace(/^\d+\.\s+/, '');
        items.push(`<li>${formatInlineMarkdown(itemText, addDofollow)}</li>`);
        i++;
      }
      blocks.push(`<ol>\n  ${items.join('\n  ')}\n</ol>`);
      continue;
    }

    // Regular paragraph (stop at empty line or next block construct)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,6}\s+|```|>|[-*+]\s+|\d+\.\s+|(-{3,}|\*{3,}|_{3,})$)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push(`<p>${formatInlineMarkdown(paraLines.join(' '), addDofollow)}</p>`);
    }
  }

  return blocks.join('\n\n');
}
