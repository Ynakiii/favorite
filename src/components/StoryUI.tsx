import { ArrowLeft, Heart, Sparkles } from 'lucide-react'
import { useState, type ButtonHTMLAttributes } from 'react'
import { story } from '../config/personalization'
import { Bow, Flourish } from './Illustrations'

export function StoryButton({ children, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={`story-button ${className}`} {...props}>{children}</button>
}

export function ChapterLabel({ chapter }: { chapter: number }) {
  return <p className="chapter-label"><span />{story.chapters[chapter - 1]}<span /></p>
}

export function Header({ chapter, onBack }: { chapter: number; onBack: () => void }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-left">
          {chapter > 1 && <button type="button" className="back-button" onClick={onBack}><ArrowLeft size={17} /><span>Back</span></button>}
        </div>
        <div className="wordmark"><Bow /> <span>{story.title}</span></div>
        <div className="chapter-count">{chapter > 0 && <span>Chapter {chapter} <span className="count-total">/ 7</span></span>}</div>
      </div>
    </header>
  )
}

export function ChapterProgress({ chapter }: { chapter: number }) {
  return (
    <ol className="chapter-progress" aria-label="Story progress">
      {story.chapters.map((label, index) => (
        <li key={label} aria-current={chapter === index + 1 ? 'step' : undefined} data-complete={chapter > index + 1}>
          <Heart size={15} aria-hidden="true" /><span className="sr-only">{label}</span>
        </li>
      ))}
    </ol>
  )
}

export function EasterEgg({ chapter }: { chapter: number }) {
  const [visible, setVisible] = useState(false)
  const message = story.easterEggs[(chapter - 1) % story.easterEggs.length]
  return (
    <div className="easter-egg" onKeyDown={(event) => { if (event.key === 'Escape') setVisible(false) }}>
      <button type="button" className="egg-button" aria-label="Reveal a hidden note" aria-expanded={visible} onClick={() => setVisible(!visible)}>
        <Heart size={16} aria-hidden="true" fill={visible ? 'currentColor' : 'none'} />
      </button>
      <div className="egg-message" role="status">{visible && <span>{message}</span>}</div>
    </div>
  )
}

const petals = [
  { left: '8%', top: '21%', delay: '-3s' },
  { left: '17%', top: '73%', delay: '-5s' },
  { left: '28%', top: '12%', delay: '-8s' },
  { left: '76%', top: '16%', delay: '-2s' },
  { left: '87%', top: '68%', delay: '-7s' },
  { left: '95%', top: '38%', delay: '-5s' },
  { left: '65%', top: '88%', delay: '-3s' },
]

export function StoryDecor() {
  return (
    <div className="story-decor" aria-hidden="true">
      <Flourish className="floral floral-top" />
      <Flourish className="floral floral-bottom" />
      {petals.map(({ left, top, delay }) => (
        <i key={left} className="petal" style={{ left, top, animationDelay: delay }} />
      ))}
    </div>
  )
}

export function SparkleRule() {
  return <div className="sparkle-rule" aria-hidden="true"><span /><Sparkles size={16} /><span /></div>
}
