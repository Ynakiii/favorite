import { Heart } from 'lucide-react'
import { useEffect, useState } from 'react'
import { story } from '../config/personalization'
import { Flourish } from './Illustrations'
import { ChapterLabel, StoryButton } from './StoryUI'

const formatters = story.distance.places.map(({ zone }) =>
  new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit' }),
)

function Postcard() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000 * 10)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <figure className="distance-postcard">
      <div className="postcard-map">
        <Flourish className="map-floral" />
        <svg viewBox="0 0 490 220" fill="none" aria-hidden="true">
          <defs><pattern id="ocean" width="27" height="13" patternUnits="userSpaceOnUse"><path d="M2 7q4-3 8 0t8 0" stroke="#e6a9bd" strokeOpacity=".27"/></pattern></defs>
          <path d="M0 0H490V220H0Z" fill="url(#ocean)"/>
          <g fill="#f2c5d5" stroke="#c77998" strokeWidth="1.4">
            <path d="m109 99 10-6 11 4 8-8 5 14-7 12-3 18 10 8-3 8-11-5-12-14-3-14-12-4Zm32 53 9-8 7 8-6 10-8-3Zm22 11 6-8 8 6 7-3 5 9-7 14-12 1-7-9Zm-53-19 4 3-10 15-7 4 3-9Z"/>
            <path d="m334 104 12-15 17-4 7-17 9-8 5-15 6 2 1 20-10 19-12 6-7 12-19 9-10 7-7-5Zm51-63 5-11 10 2 7-11 6 4 1 14-11 11-10-4Zm-62 75-9 5-3 10 7 3 10-11Z"/>
          </g>
          <path d="M131 126 Q235 4 374 78" stroke="#b96587" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 7" className="flight-trail"/>
          <g fill="#ae5277" stroke="#fff6f8" strokeWidth="2"><circle cx="131" cy="126" r="5"/><circle cx="374" cy="78" r="5"/></g>
          <g className="paper-airplane" fill="#fff8fa" stroke="#ab5076" strokeWidth="1.6" strokeLinejoin="round" transform="translate(239 56) rotate(-5)">
            <path d="m-12 2 24-8-7 19-5-7-8 2 3-5Zm12 4L12-6"/>
          </g>
        </svg>
      </div>
      <figcaption className="postcard-times">
        {story.distance.places.map(({ label }, index) => (
          <div key={label}><strong>{label}</strong><span>{formatters[index].format(now)}</span></div>
        ))}
        <Heart size={15} aria-hidden="true" className="postcard-heart" />
      </figcaption>
    </figure>
  )
}

export function DistanceConnection({ onNext }: { onNext: () => void }) {
  return (
    <section className="chapter chapter-stack distance-chapter">
      <ChapterLabel chapter={3} />
      <h1>{story.distance.heading}</h1>
      <p className="chapter-lead">{story.distance.lead}</p>
      <Postcard />
      <p className="chapter-body">{story.distance.message}</p>
      <StoryButton onClick={onNext}>{story.buttons.distance}</StoryButton>
    </section>
  )
}
