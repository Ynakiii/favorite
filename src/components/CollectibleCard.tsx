import { Heart, Sparkles } from 'lucide-react'
import { Bow } from './Illustrations'
import { cardFields, type CardDetails } from '../config/personalization'

export function CollectibleCard({ card, photo, since, doll = false }: {
  card: CardDetails
  photo: { src: string; alt: string; position?: string }
  since?: string
  doll?: boolean
}) {
  return (
    <article className={`collectible-card ${doll ? 'doll-card' : ''}`} aria-label={card.title}>
      <div className="card-border">
        <div className="card-crest" aria-hidden="true"><Sparkles size={18} /><Bow /><Sparkles size={18} /></div>
        <h2>{card.title}</h2>
        <div className="card-picture">
          <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} />
          <span className="card-heart" aria-hidden="true"><Heart size={14} /></span>
        </div>
        <dl className="card-fields">
          {cardFields(card, since).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
    </article>
  )
}
