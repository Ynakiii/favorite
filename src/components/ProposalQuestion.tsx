import { Heart, Sparkles } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { story } from '../config/personalization'
import { Bow, Bunny } from './Illustrations'
import { ChapterLabel, SparkleRule } from './StoryUI'
import { escapeLimit, useRunawayButton } from './useRunawayButton'

export function ProposalQuestion({ onAnswer }: { onAnswer: (answer: 'yes' | 'wait') => void }) {
  const photo = story.photos[2]
  const { slot, yes, button, x, y, reaction, onPointerMove, onPointerDown, onClick } = useRunawayButton(() => onAnswer('wait'))
  const noteIndex = reaction?.attempt === 2 ? (Math.cos(reaction.angle) < 0 ? 2 : 1) : reaction?.attempt === 3 ? 3 : 0
  const note = reaction?.attempt === escapeLimit && reaction.landed ? story.proposal.landingNote : story.proposal.escapeNotes[noteIndex]

  return (
    <section className="chapter chapter-stack proposal" onPointerMove={onPointerMove}>
      <ChapterLabel chapter={6} />
      <div className="proposal-portrait">
        <Bow className="proposal-bow" />
        <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} />
        <div className={reaction?.floatingTop === undefined ? 'proposal-companion' : 'proposal-companion companion-floating'}
          style={{ top: reaction?.floatingTop }}>
          <div className="proposal-bunny" aria-hidden="true">
            <div className={reaction ? 'bunny-reacting' : ''} key={reaction?.attempt ?? 0}>
              <Bunny giggling={Boolean(reaction && !reaction.landed)} />
              {reaction && <div className="bunny-hearts"><Heart /><Heart /><Heart /></div>}
            </div>
          </div>
          <AnimatePresence>
            {reaction && (
              <m.div key={note} className="bunny-speech" aria-hidden="true"
                initial={{ opacity: 0, scale: 0.76, y: 7 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 370, damping: 24 }}>
                {note}
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="proposal-salutation">{story.proposal.lead}</p>
      <h1>{story.proposal.question}</h1>
      <SparkleRule />
      <p className="chapter-lead">{story.proposal.message}</p>
      <div className="proposal-actions">
        <button ref={yes} type="button" className="story-button yes-button" onClick={() => onAnswer('yes')}>{story.buttons.yes}</button>
        <div className="runaway-slot" ref={slot}>
          {reaction && (
            <span className="runaway-trail" key={reaction.attempt} aria-hidden="true" style={{ left: reaction.from.x, top: reaction.from.y }}>
              <span style={{ rotate: `${reaction.angle}rad` }}><Sparkles size={17} /></span>
            </span>
          )}
          <m.div className="runaway-position" style={{ x, y }}>
            <button ref={button} type="button" className="story-button secondary-button wait-button"
              data-escaping={Boolean(reaction && !reaction.landed)}
              data-tilt={reaction?.canTilt}
              onPointerDown={onPointerDown} onClick={onClick}>
              {story.buttons.wait}
            </button>
          </m.div>
        </div>
      </div>
    </section>
  )
}
