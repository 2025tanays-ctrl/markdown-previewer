import { Eye } from 'lucide-react'

export function PreviewPane({ html, isEmpty }) {
  return (
    <div className="mp-pane mp-preview-pane">
      <div className="mp-pane-label">
        <div className="mp-pane-dot mp-pane-dot--preview"></div>
        <span>Preview</span>
      </div>
      {isEmpty ? (
        <div className="mp-empty">
          <Eye />
          <span>Start typing markdown to see the preview</span>
          <span className="mp-empty-sub">Supports headings, lists, code blocks, and more</span>
        </div>
      ) : (
        <div
          className="mp-preview"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )}
    </div>
  )
}