import { Heart } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { story } from '../config/personalization'
import { useReveal } from '../hooks/useReveal'
import { Bow, Flourish } from './Illustrations'
import { ChapterLabel, StoryButton } from './StoryUI'

export function LoveLetter({ onNext }: { onNext: () => void }) {
  const { stage, open } = useReveal(660)
  const greeting = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (stage === 'revealed') greeting.current?.focus({ preventScroll: true })
  }, [stage])

  return (
    <section className="chapter chapter-stack letter-chapter">
      <ChapterLabel chapter={5} />
      <h1>{story.letter.heading}</h1>
      {stage === 'revealed' ? (
        <>
          <article className="letter-paper reveal-in" aria-label="A letter for Baby Girl">
            <Flourish className="letter-floral" />
            <p ref={greeting} className="letter-greeting" tabIndex={-1}>{story.letter.greeting}</p>
            {story.letter.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="signature">{story.letter.signoff}</p>
          </article>
          <StoryButton onClick={onNext}>{story.buttons.letter}</StoryButton>
        </>
      ) : (
        <button type="button" className={`envelope-trigger ${stage === 'opening' ? 'envelope-opening' : ''}`}
          onClick={open} disabled={stage === 'opening'} aria-label={story.buttons.openLetter}>
          <span className="envelope" aria-hidden="true">
            <span className="envelope-paper"><Bow />{story.nickname}</span>
            <span className="envelope-folds" />
            <span className="envelope-flap" />
            <span className="wax-seal"><Heart size={24} fill="currentColor" /></span>
          </span>
          <span className="story-button" aria-hidden="true">{story.buttons.openLetter} ♡</span>
        </button>
      )}
    </section>
  )
}
