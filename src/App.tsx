import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, useIsPresent, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { AnswerScreen, type Answer } from './components/AnswerScreens'
import { BlindBox, OpeningScreen, SpecialDelivery } from './components/GiftChapters'
import { DistanceConnection } from './components/DistanceConnection'
import { PhotoScrapbook } from './components/PhotoScrapbook'
import { LoveLetter } from './components/LoveLetter'
import { ProposalQuestion } from './components/ProposalQuestion'
import { MusicPlayer, type MusicControls } from './components/MusicPlayer'
import { ChapterProgress, EasterEgg, Header, StoryDecor } from './components/StoryUI'
import { story } from './config/personalization'

const theme = Object.fromEntries(Object.entries(story.theme).map(([key, value]) => [`--${key}`, value])) as CSSProperties

function ChapterFrame({ chapter, children }: { chapter: number; children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const isPresent = useIsPresent()

  useLayoutEffect(() => {
    frame.current?.closest('main')?.scrollTo(0, 0)
    if (chapter > 0) {
      const heading = frame.current?.querySelector('h1')
      if (heading) {
        heading.tabIndex = -1
        heading.focus({ preventScroll: true })
      }
    }
  }, [chapter])

  return (
    <m.div ref={frame} className="chapter-frame" inert={!isPresent}
      initial={{ opacity: 0, y: reduced ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduced ? 0 : -7 }}
      transition={{ duration: reduced ? 0.1 : 0.28, ease: 'easeOut' }}>
      {children}
    </m.div>
  )
}

export default function App() {
  const [chapter, setChapter] = useState(0)
  const [answer, setAnswer] = useState<Answer | null>(null)
  const music = useRef<MusicControls>(null)
  const start = useCallback(() => setChapter(1), [])
  const completeDelivery = useCallback(() => setChapter((current) => current === 1 ? 2 : current), [])

  function advance(from: number) {
    setChapter((current) => current === from ? from + 1 : current)
  }

  useEffect(() => {
    document.title = `${story.title} ♡`
  }, [])

  useEffect(() => {
    const paths = chapter === 1 ? [story.collectible.src] : chapter === 3 ? story.photos.map((photo) => photo.src) : []
    for (const path of paths) {
      const preload = new Image()
      preload.src = path
    }
  }, [chapter])

  function selectAnswer(choice: Answer['choice']) {
    setAnswer({ choice, at: new Date() })
    setChapter(7)
  }

  function back() {
    if (chapter === 7) setAnswer(null)
    setChapter((current) => Math.max(1, current - 1))
  }

  function replay() {
    setAnswer(null)
    setChapter(0)
  }

  const chapters = [
    <OpeningScreen onContinue={start} />,
    <SpecialDelivery onOpen={() => music.current?.playAtOpening()} onNext={completeDelivery} />,
    <BlindBox onNext={() => advance(2)} />,
    <DistanceConnection onNext={() => advance(3)} />,
    <PhotoScrapbook onNext={() => advance(4)} />,
    <LoveLetter onNext={() => advance(5)} />,
    <ProposalQuestion onAnswer={selectAnswer} />,
    answer && <AnswerScreen answer={answer} onReplay={replay} />,
  ]

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div className="story-app" style={theme}>
          <Header chapter={chapter} onBack={back} />
          <main className="story-scroll">
            <div className="story-stage">
              <StoryDecor />
              <AnimatePresence mode="wait">
                <ChapterFrame key={chapter} chapter={chapter}>{chapters[chapter]}</ChapterFrame>
              </AnimatePresence>
            </div>
          </main>
          <footer className="site-footer">
            <div className="footer-inner">
              <MusicPlayer ref={music} />
              {chapter > 0 && <><ChapterProgress chapter={chapter} /><EasterEgg key={chapter} chapter={chapter} /></>}
            </div>
          </footer>
        </div>
      </LazyMotion>
    </MotionConfig>
  )
}
