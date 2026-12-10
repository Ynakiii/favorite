import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { story } from '../config/personalization'
import { Bow } from './Illustrations'
import { ChapterLabel, StoryButton } from './StoryUI'

function PhotoViewer({ index, onSelect, onClose }: {
  index: number; onSelect: (index: number) => void; onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const photo = story.photos[index]
  const count = story.photos.length

  useEffect(() => {
    if (dialog.current && !dialog.current.open) {
      dialog.current.showModal()
      close.current?.focus()
    }
  }, [])

  function move(step: number) {
    onSelect((index + step + count) % count)
  }

  return (
    <dialog ref={dialog} className="photo-dialog" aria-label="Photo viewer" onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
        if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
      }}>
      <div className="photo-dialog-content">
        <button ref={close} type="button" className="icon-button close-photo" aria-label="Close photo" onClick={() => dialog.current?.close()}><X size={22} /></button>
        <figure>
          <img src={photo.src} alt={photo.alt} />
          <figcaption aria-live="polite">{photo.caption}</figcaption>
        </figure>
        <div className="photo-controls">
          <button type="button" className="icon-button" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft size={21} /></button>
          <span>{index + 1} / {count}</span>
          <button type="button" className="icon-button" aria-label="Next photo" onClick={() => move(1)}><ChevronRight size={21} /></button>
        </div>
      </div>
    </dialog>
  )
}

export function PhotoScrapbook({ onNext }: { onNext: () => void }) {
  const [selected, setSelected] = useState<number | null>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)

  return (
    <section className="chapter chapter-stack scrapbook">
      <ChapterLabel chapter={4} />
      <h1>{story.scrapbook.heading}</h1>
      <p className="chapter-lead">{story.scrapbook.lead}</p>
      <div className="polaroid-grid">
        {story.photos.map((photo, index) => (
          <button key={photo.src} className="polaroid" type="button" aria-label={`View photo: ${photo.caption}`}
            onClick={(event) => { trigger.current = event.currentTarget; setSelected(index) }}>
            <span className="polaroid-tape" aria-hidden="true" />
            <img src={photo.src} alt={photo.alt} loading="lazy" style={{ objectPosition: photo.position }} />
            <span className="polaroid-caption">{photo.caption}</span>
            <span className="polaroid-zoom" aria-hidden="true"><Maximize2 size={14} /></span>
          </button>
        ))}
        <Bow className="scrapbook-bow" />
      </div>
      <StoryButton onClick={onNext}>{story.buttons.photos}</StoryButton>
      {selected !== null && <PhotoViewer index={selected} onSelect={setSelected} onClose={() => {
        setSelected(null)
        trigger.current?.focus()
      }} />}
    </section>
  )
}
