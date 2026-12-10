import { animate, useMotionValue } from 'motion/react'
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { findRunawayPosition, type Point } from './runawayPosition'

export const escapeLimit = 3
const reducedMotion = '(prefers-reduced-motion: reduce)'
type Reaction = { attempt: number; from: Point; angle: number; landed: boolean; canTilt: boolean; floatingTop?: number }

export function useRunawayButton(onSelect: () => void) {
  const slot = useRef<HTMLDivElement>(null)
  const yes = useRef<HTMLButtonElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const flight = useRef<ReturnType<typeof animate> | null>(null)
  const count = useRef(0)
  const previous = useRef<Point[]>([])
  const ignoreClick = useRef(false)
  const reduce = useRef(false)
  const [reaction, setReaction] = useState<Reaction | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  useEffect(() => {
    const scroller = slot.current?.closest('main')
    const visualViewport = window.visualViewport
    const preference = window.matchMedia(reducedMotion)
    reduce.current = preference.matches

    function resetPosition() {
      flight.current?.stop()
      flight.current = null
      x.jump(0)
      y.jump(0)
      previous.current = []
      setReaction(null)
    }

    function updatePreference() {
      reduce.current = preference.matches
      resetPosition()
    }

    const observer = new ResizeObserver(resetPosition)
    if (scroller) observer.observe(scroller)
    if (slot.current) observer.observe(slot.current)
    if (yes.current) observer.observe(yes.current)
    scroller?.addEventListener('scroll', resetPosition, { passive: true })
    window.addEventListener('resize', resetPosition)
    visualViewport?.addEventListener('resize', resetPosition)
    visualViewport?.addEventListener('scroll', resetPosition)
    preference.addEventListener('change', updatePreference)
    return () => {
      flight.current?.stop()
      observer.disconnect()
      scroller?.removeEventListener('scroll', resetPosition)
      window.removeEventListener('resize', resetPosition)
      visualViewport?.removeEventListener('resize', resetPosition)
      visualViewport?.removeEventListener('scroll', resetPosition)
      preference.removeEventListener('change', updatePreference)
    }
  }, [x, y])

  useEffect(() => {
    if (!reaction) return
    const timeout = window.setTimeout(() => setReaction(null), 1900)
    return () => window.clearTimeout(timeout)
  }, [reaction])

  function available() {
    return count.current < escapeLimit && !reduce.current
  }

  function escape(pointer: Point) {
    const anchor = slot.current
    const scroller = anchor?.closest('main')
    if (!anchor || !scroller || !yes.current) return false

    const bounds = anchor.getBoundingClientRect()
    const start = { x: x.get(), y: y.get() }
    const from = { x: bounds.left + bounds.width / 2 + start.x, y: bounds.top + bounds.height / 2 + start.y }
    const position = findRunawayPosition(anchor, scroller, yes.current, from, pointer, previous.current)
    if (!position) return false

    const delta = { x: position.destination.x - from.x, y: position.destination.y - from.y }
    const attempt = ++count.current
    previous.current.push(from)
    const portrait = anchor.closest('.proposal')?.querySelector('.proposal-portrait')?.getBoundingClientRect()
    const visibleTop = Math.max(scroller.getBoundingClientRect().top, window.visualViewport?.offsetTop ?? 0)
    const floatingTop = portrait && portrait.bottom < visibleTop + 68 ? visibleTop + 12 : undefined
    const next = { attempt, from: start, angle: Math.atan2(delta.y, delta.x), landed: false, canTilt: position.canTilt, floatingTop }
    setReaction(next)
    flight.current = animate(0, 1, {
      type: 'spring', stiffness: 310, damping: 25, mass: 0.55, restDelta: 0.002,
      onUpdate: (value) => {
        const progress = Math.min(1, Math.max(0, value))
        x.set(start.x + delta.x * progress)
        y.set(start.y + delta.y * progress)
      },
      onComplete: () => {
        flight.current = null
        setReaction({ ...next, landed: true })
      },
    })
    return true
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || event.buttons !== 0 || flight.current || !available() ||
      button.current?.matches(':focus-visible')) return
    const bounds = button.current?.getBoundingClientRect()
    const { clientX: x, clientY: y } = event
    if (bounds && x >= bounds.left - 6 && x <= bounds.right + 6 && y >= bounds.top - 9 && y <= bounds.bottom + 9) {
      escape({ x, y })
    }
  }

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    ignoreClick.current = false
    if (!event.isPrimary || event.button !== 0 || reduce.current) return
    if (!flight.current && (!available() || !escape({ x: event.clientX, y: event.clientY }))) return

    // Consume this press, including the click Safari can send after the button moves.
    ignoreClick.current = true
    event.preventDefault()
    if (event.pointerType !== 'mouse') event.currentTarget.setPointerCapture(event.pointerId)
  }

  function onClick(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail !== 0 && ignoreClick.current) {
      ignoreClick.current = false
      return
    }
    onSelect()
  }

  return { slot, yes, button, x, y, reaction, onPointerMove, onPointerDown, onClick }
}
