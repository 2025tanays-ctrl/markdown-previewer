import { FileText, Sun, Moon, HelpCircle } from 'lucide-react'

export function Header({ stats, onReset, onThemeToggle, currentTheme, onGuideToggle }) {
  return (
    <header className="mp-header">
      <div className="mp-logo">
        <FileText className="mp-logo-icon" />
        <span>Markdown Previewer</span>
      </div>

      <div className="mp-header-controls">
        <div className="mp-header-badges">
          <div className="mp-badge">
            <span>{stats.words}</span>
            <span style={{ marginLeft: '0.25rem' }}>words</span>
          </div>
          <div className="mp-badge">
            <span>{stats.chars}</span>
            <span style={{ marginLeft: '0.25rem' }}>chars</span>
          </div>
          <div className="mp-badge">
            <span>{stats.lines}</span>
            <span style={{ marginLeft: '0.25rem' }}>lines</span>
          </div>
        </div>

        <button
          className="mp-btn"
          onClick={onGuideToggle}
          title="Show Markdown Syntax Guide"
        >
          <HelpCircle style={{ width: '16px', height: '16px', marginRight: '0.5rem' }} />
          Guide
        </button>

        <button
          className="mp-theme-toggle"
          onClick={onThemeToggle}
          title={`Switch to ${currentTheme === 'light' ? 'dark' : 'light'} mode`}
        >
          {currentTheme === 'light' ? <Moon /> : <Sun />}
        </button>

        <button
          className="mp-btn"
          onClick={onReset}
          title="Clear all content"
        >
          Reset
        </button>
      </div>
    </header>
  )
}