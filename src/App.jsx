import { useState } from 'react'
import { useMarkdown } from './hooks/useMarkdown'
import { Header } from './components/Header'
import { EditorPane } from './components/EditorPane'
import { PreviewPane } from './components/PreviewPane'
import { SyntaxGuide } from './components/SyntaxGuide'
import './App.css'

export default function App() {
  const { markdown, html, stats, setMarkdown, reset } = useMarkdown()
  const [theme, setTheme] = useState('light')
  const [showGuide, setShowGuide] = useState(false)

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <div className={`mp-root mp-theme-${theme}`}>
      <Header 
        stats={stats} 
        onReset={reset}
        onThemeToggle={toggleTheme}
        currentTheme={theme}
        onGuideToggle={() => setShowGuide(!showGuide)}
      />
      <main className="mp-main">
        <EditorPane value={markdown} onChange={setMarkdown} />
        <PreviewPane html={html} isEmpty={!markdown.trim()} />
        {showGuide && <SyntaxGuide onClose={() => setShowGuide(false)} />}
      </main>
    </div>
  )
}