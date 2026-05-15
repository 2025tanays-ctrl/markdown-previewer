import { useMemo, useCallback } from 'react'
import { marked } from 'marked'
import { useLocalStorage } from './useLocalStorage'

marked.setOptions({ breaks: true, gfm: true })

const DEFAULT = `# Markdown Previewer

Write markdown on the left, see the preview on the right.

---

## Basics

**Bold**, *italic*, and \`inline code\`.

> A blockquote looks like this.

### Code

\`\`\`js
function add(a, b) {
  return a + b;
}
\`\`\`

### List

- Item one
- Item two
- Item three

### Table

| Name  | Type   |
|-------|--------|
| Alice | Admin  |
| Bob   | Editor |

---

Start typing to get started.
`

export function useMarkdown() {
  const [markdown, setMarkdown] = useLocalStorage('mp-content', DEFAULT)

  const html = useMemo(() => marked.parse(markdown), [markdown])

  const stats = useMemo(() => {
    const trimmed = markdown.trim()
    return {
      words: trimmed ? trimmed.split(/\s+/).length : 0,
      chars: markdown.length,
      lines: markdown.split('\n').length,
    }
  }, [markdown])

  const reset = useCallback(() => setMarkdown(DEFAULT), [setMarkdown])

  return { markdown, html, stats, setMarkdown, reset }
}
