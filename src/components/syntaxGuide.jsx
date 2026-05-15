import { X } from 'lucide-react'

export function SyntaxGuide({ onClose }) {
  const syntaxItems = {
    'Headings': [
      { syntax: '# Heading 1', desc: 'H1 heading' },
      { syntax: '## Heading 2', desc: 'H2 heading' },
      { syntax: '### Heading 3', desc: 'H3 heading' },
      { syntax: '#### Heading 4', desc: 'H4 heading' },
    ],
    'Formatting': [
      { syntax: '**bold text**', desc: 'Make text bold' },
      { syntax: '*italic text*', desc: 'Make text italic' },
      { syntax: '***bold italic***', desc: 'Bold and italic' },
      { syntax: '~~strikethrough~~', desc: 'Strike through text' },
      { syntax: '`inline code`', desc: 'Inline code' },
    ],
    'Lists': [
      { syntax: '- Item 1\n- Item 2', desc: 'Unordered list' },
      { syntax: '1. Item 1\n2. Item 2', desc: 'Ordered list' },
      { syntax: '> Quote', desc: 'Block quote' },
    ],
    'Links & Images': [
      { syntax: '[link](http://example.com)', desc: 'Hyperlink' },
      { syntax: '![alt](image.jpg)', desc: 'Embed image' },
      { syntax: '[link](#section)', desc: 'Anchor link' },
    ],
    'Code Blocks': [
      { 
        syntax: '```\ncode here\n```', 
        desc: 'Code block' 
      },
      { 
        syntax: '```javascript\ncode\n```', 
        desc: 'Syntax highlighted code' 
      },
    ],
    'Other Elements': [
      { syntax: '---', desc: 'Horizontal rule' },
      { syntax: '| Header 1 | Header 2 |\n|----------|----------|\n| Cell 1 | Cell 2 |', desc: 'Table' },
    ],
  }

  return (
    <div className="mp-syntax-guide">
      <div className="mp-guide-header">
        <h2 className="mp-guide-title">Markdown Guide</h2>
        <button className="mp-guide-close" onClick={onClose}>
          ✕
        </button>
      </div>

      <div className="mp-guide-content">
        {Object.entries(syntaxItems).map(([category, items]) => (
          <div key={category} className="mp-guide-section">
            <h3 className="mp-guide-section-title">{category}</h3>
            {items.map((item, idx) => (
              <div key={idx} className="mp-guide-item">
                <div className="mp-guide-syntax">
                  {item.syntax}
                </div>
                <div className="mp-guide-description">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}