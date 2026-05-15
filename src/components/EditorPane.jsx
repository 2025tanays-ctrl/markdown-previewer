
export function EditorPane({ value, onChange }) {
  return (
    <div className="mp-pane mp-editor-pane">
      <div className="mp-pane-label">
        <div className="mp-pane-dot mp-pane-dot--editor"></div>
        <span>Markdown </span>
      </div>
      <textarea
        className="mp-editor"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter your markdown here..."
        spellCheck="true"
      />
    </div>
  )
}