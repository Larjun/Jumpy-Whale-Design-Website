import { useEffect, useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import Lenis from 'lenis'

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis: Lenis | null = null
/** How far down each visited page was, so Back returns to the same place. */
const positions = new Map<string, number>()
let currentKey = ''

function jumpTo(top: number) {
  window.scrollTo({ top, behavior: 'instant' })
  lenis?.resize()
  lenis?.scrollTo(top, { immediate: true, force: true })
}

/** Scrolls smoothly to an element, leaving room for the header above it. */
export function scrollToElement(element: HTMLElement, room = 104) {
  if (lenis) lenis.scrollTo(element, { offset: -room })
  else window.scrollTo({ top: element.getBoundingClientRect().top + scrollY - room })
}

/** Smooth scrolling on every page. New pages start at the top, and Back returns to your place. */
export function useSmoothScroll() {
  const { key, state } = useLocation()
  const type = useNavigationType()
  const keepScroll = (state as { keepScroll?: boolean } | null)?.keepScroll

  useEffect(() => {
    history.scrollRestoration = 'manual'
    if (!reducedMotion()) lenis = new Lenis({ autoRaf: true })
    const save = () => positions.set(currentKey, scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => {
      window.removeEventListener('scroll', save)
      lenis?.destroy()
      lenis = null
    }
  }, [])

  useLayoutEffect(() => {
    currentKey = key
    if (type === 'POP') jumpTo(positions.get(key) ?? 0)
    else if (!keepScroll) jumpTo(0)
  }, [key, type, keepScroll])
}
