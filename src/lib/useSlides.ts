import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react'
import { reducedMotion } from '@/lib/scroll'

/**
 * A row of slides that scrolls sideways. Touch and trackpad swipes are the browser's own
 * scrolling. This adds arrows, arrow keys and dragging with a mouse.
 */
export function useSlides(count: number, start = 0) {
  const track = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(start)
  /** Where the row is heading, so quick clicks on an arrow add up. */
  const target = useRef(start)
  const settle = useRef(0)
  const drag = useRef({ active: false, moved: false, x: 0, left: 0, from: 0 })

  const go = useCallback(
    (index: number, smooth = true) => {
      const next = (index + count) % count
      target.current = next
      const slide = track.current?.children[next] as HTMLElement | undefined
      if (!slide) return
      track.current?.scrollTo({
        left: slide.offsetLeft,
        behavior: smooth && !reducedMotion() ? 'smooth' : 'instant',
      })
    },
    [count],
  )
  const step = useCallback((by: number) => go(target.current + by), [go])

  useEffect(() => {
    if (start) go(start, false)
    return () => clearTimeout(settle.current)
  }, [start, go])

  const onScroll = () => {
    const el = track.current
    if (!el) return
    const index = Math.min(count - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth)))
    setCurrent(index)
    clearTimeout(settle.current)
    settle.current = window.setTimeout(() => {
      if (drag.current.active) return
      target.current = index
      el.style.scrollSnapType = ''
    }, 150)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    e.stopPropagation()
    track.current?.focus({ preventScroll: true })
    step(e.key === 'ArrowRight' ? 1 : -1)
  }

  const onPointerDown = (e: PointerEvent) => {
    drag.current.moved = false
    if (e.pointerType !== 'mouse' || e.button !== 0 || !track.current) return
    drag.current = {
      active: true,
      moved: false,
      x: e.clientX,
      left: track.current.scrollLeft,
      from: current,
    }
  }
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current
    const el = track.current
    if (!d.active || !el) return
    if (!d.moved && Math.abs(e.clientX - d.x) < 6) return
    if (!d.moved) {
      d.moved = true
      el.setPointerCapture(e.pointerId)
      el.style.scrollSnapType = 'none'
    }
    el.scrollLeft = d.left - (e.clientX - d.x)
  }
  const onPointerUp = (e: PointerEvent) => {
    const d = drag.current
    if (!d.active) return
    d.active = false
    if (!d.moved) return
    const distance = d.x - e.clientX
    const by = Math.abs(distance) > 40 ? Math.sign(distance) : 0
    go(Math.min(count - 1, Math.max(0, d.from + by)))
  }
  /** Letting go of a drag must not open the link under the mouse. */
  const onClickCapture = (e: MouseEvent) => {
    if (!drag.current.moved) return
    drag.current.moved = false
    e.preventDefault()
    e.stopPropagation()
  }

  const trackProps = {
    ref: track,
    className: 'track',
    tabIndex: 0,
    'data-lenis-prevent-horizontal': true,
    onScroll,
    onKeyDown,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
    onClickCapture,
  }
  return { current, go, step, trackProps }
}
