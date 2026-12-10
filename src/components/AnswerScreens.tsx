import { Download, RotateCcw, Send } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { story } from '../config/personalization'
import { japanDate, saveKeepsake } from '../utils/keepsake'
import { Bow, Bunny, Flourish } from './Illustrations'
import { CollectibleCard } from './CollectibleCard'
import { ChapterLabel, StoryButton } from './StoryUI'

export type Answer = { choice: 'yes' | 'wait'; at: Date }

function Celebration() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !canvas.current) return
    const element = canvas.current
    let reset: (() => void) | undefined
    let active = true

    void import('canvas-confetti').then(({ default: confetti }) => {
      if (!active) return
      const fire = confetti.create(element, { resize: true, disableForReducedMotion: true })
      reset = fire.reset
      const heart = confetti.shapeFromPath({ path: 'M10 19L2 11C-4 4 5-2 10 5C15-2 24 4 18 11Z' })
      const petal = confetti.shapeFromPath({ path: 'M2 12Q0 2 10 1Q20 9 12 16Q5 20 2 12Z' })
      const options = { particleCount: 33, spread: 70, startVelocity: 34, ticks: 145, scalar: 1.08, colors: ['#f4a1c2', '#ce618e', '#f9cbda', '#fff1db'], shapes: [heart, petal] }
      void fire({ ...options, angle: 65, origin: { x: 0.14, y: 0.7 } })
      void fire({ ...options, angle: 115, origin: { x: 0.86, y: 0.7 } })
    }).catch(() => undefined)

    return () => { active = false; reset?.() }
  }, [reduced])

  return <canvas ref={canvas} className="celebration-confetti" aria-hidden="true" />
}

function AnswerActions({ answer, onReplay, since }: { answer: Answer; onReplay: () => void; since?: string }) {
  const [status, setStatus] = useState('')
  const [saving, setSaving] = useState(false)
  const [manual, setManual] = useState(false)
  const shareText = story[answer.choice].share

  async function share() {
    setStatus('')
    setManual(false)
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ text: shareText })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(shareText)
      setStatus('Message copied. Paste it into your conversation whenever you’re ready.')
    } catch {
      setManual(true)
      setStatus('Select and copy your message below.')
    }
  }

  async function download() {
    setSaving(true)
    setStatus('')
    try {
      await saveKeepsake(story.cards[answer.choice], since)
      setStatus('Your PNG keepsake is ready.')
    } catch {
      setStatus('The keepsake could not be created. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="answer-actions">
      <StoryButton onClick={() => void download()} disabled={saving}><Download size={17} />{saving ? 'Preparing keepsake…' : story.buttons[answer.choice === 'yes' ? 'save' : 'keep']}</StoryButton>
      <StoryButton className="secondary-button" onClick={() => void share()}><Send size={16} />{story.buttons.share}</StoryButton>
      <div className="answer-status" role="status">{status}</div>
      {manual && <textarea aria-label="Your answer to copy" value={shareText} readOnly onFocus={(event) => event.currentTarget.select()} />}
      <button type="button" className="text-button replay" onClick={onReplay}><RotateCcw size={15} />{story.buttons.replay}</button>
    </div>
  )
}

export function AnswerScreen({ answer, onReplay }: { answer: Answer; onReplay: () => void }) {
  const yes = answer.choice === 'yes'
  const content = story[answer.choice]
  const since = yes ? japanDate(answer.at) : undefined

  return (
    <section className={`chapter chapter-stack answer-chapter ${yes ? 'answer-yes' : 'answer-wait'}`}>
      {yes && <Celebration />}
      <ChapterLabel chapter={7} />
      {yes ? <Bow className="answer-bow" /> : <div className="farewell-bunny"><Flourish /><Bunny flower /></div>}
      <h1>{content.heading}</h1>
      {yes && <p className="chapter-lead">{story.yes.lead}</p>}
      <div className="answer-composition">
        {yes && <CollectibleCard card={story.cards.yes} photo={story.photos[2]} since={since} />}
        <div className="answer-copy">
          <div className="answer-message">{content.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <AnswerActions answer={answer} since={since} onReplay={onReplay} />
        </div>
      </div>
    </section>
  )
}
