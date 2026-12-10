import { ArrowRight, Heart, Sparkles } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { story } from '../config/personalization'
import { useReveal } from '../hooks/useReveal'
import { CollectibleCard } from './CollectibleCard'
import { Bow, Bunny, GiftIllustration } from './Illustrations'
import { ChapterLabel, SparkleRule, StoryButton } from './StoryUI'

export function OpeningScreen({ onContinue }: { onContinue: () => void }) {
  useEffect(() => {
    const timeout = window.setTimeout(onContinue, 3070)
    return () => window.clearTimeout(timeout)
  }, [onContinue])

  return (
    <section className="opening chapter-stack">
      <div className="opening-emblem" aria-hidden="true"><Sparkles size={18} /><Heart size={37} /><Sparkles size={18} /></div>
      <p>{story.intro[0]}</p>
      <h1>{story.intro[1]}</h1>
      <button type="button" className="text-button" onClick={onContinue}>Continue <ArrowRight size={15} /></button>
    </section>
  )
}

export function SpecialDelivery({ onOpen, onNext }: { onOpen: () => void; onNext: () => void }) {
  const { stage, open } = useReveal(1030)
  useEffect(() => {
    if (stage === 'revealed') onNext()
  }, [stage, onNext])

  return (
    <section className="delivery chapter">
      <div className="delivery-copy">
        <ChapterLabel chapter={1} />
        <h1><span>{story.gift.to}</span><em>{story.nickname}</em></h1>
        <SparkleRule />
        <p className="delivery-from"><b>From:</b> {story.gift.from}</p>
      </div>
      <figure className="delivery-art">
        <GiftIllustration opening={stage !== 'closed'} />
        <figcaption><span />{story.gift.edition}<span /></figcaption>
      </figure>
      <div className="delivery-action">
        <StoryButton disabled={stage !== 'closed'} onClick={() => { onOpen(); open() }}>{story.buttons.openGift}</StoryButton>
        <p className="signature">{story.subtitle}</p>
      </div>
    </section>
  )
}

export function BlindBox({ onNext }: { onNext: () => void }) {
  const { stage, open } = useReveal(630)
  const result = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (stage === 'revealed') result.current?.focus({ preventScroll: true })
  }, [stage])

  return (
    <section className={`chapter chapter-stack blind-chapter ${stage === 'revealed' ? 'blind-revealed' : ''}`}>
      <ChapterLabel chapter={2} />
      <h1>{story.blind.heading}</h1>
      {stage === 'revealed' ? (
        <div ref={result} className="blind-result reveal-in" tabIndex={-1} aria-label="Your collectible reveal">
          <CollectibleCard doll card={story.cards.blind} photo={story.collectible} />
          <div className="blind-result-copy">
            <SparkleRule />
            <p>{story.blind.reveal}</p>
            <StoryButton onClick={onNext}>{story.buttons.blind}</StoryButton>
          </div>
        </div>
      ) : (
        <button type="button" className={`blind-trigger ${stage === 'opening' ? 'blind-opening' : ''}`} aria-label={story.buttons.openBlind} disabled={stage === 'opening'} onClick={open}>
          <span className="blind-package" aria-hidden="true">
            <span className="blind-lid"><Bow /></span>
            <span className="blind-edge" />
            <span className="blind-front">
              <span className="blind-brand">{story.cards.blind.title}</span>
              <span className="blind-window"><Bunny /><Sparkles size={19} /></span>
              <span className="blind-edition">{story.blind.edition}</span>
              <span className="blind-rarity">{story.blind.rarity}</span>
            </span>
            <span className="blind-light" />
          </span>
          <span className="story-button" aria-hidden="true">{story.buttons.openBlind} ♡</span>
        </button>
      )}
    </section>
  )
}
