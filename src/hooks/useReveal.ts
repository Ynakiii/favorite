import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

export function useReveal(duration: number) {
  const [stage, setStage] = useState<'closed' | 'opening' | 'revealed'>('closed')
  const timer = useRef<number | undefined>(undefined)
  const reduced = useReducedMotion()

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function open() {
    if (stage !== 'closed') return
    if (reduced) {
      setStage('revealed')
      return
    }
    setStage('opening')
    timer.current = window.setTimeout(() => setStage('revealed'), duration)
  }

  return { stage, open }
}
