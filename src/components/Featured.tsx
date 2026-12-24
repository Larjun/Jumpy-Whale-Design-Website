import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { LIVERIES, filterUrl, label, photoPath } from '@/lib/liverylist'
import { reducedMotion } from '@/lib/scroll'
import { useSlides } from '@/lib/useSlides'

const FEATURED = LIVERIES.filter((l) => l.isFeatured)
const SECONDS_PER_SLIDE = 8

export function Featured() {
  const card = useRef<HTMLDivElement>(null)
  const { current, go, step, trackProps } = useSlides(FEATURED.length)
  const [playing, setPlaying] = useState(() => !reducedMotion())

  // Moves on by itself, but not while someone is pointing at it or using it by keyboard.
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      const busy = card.current?.matches(':hover, :has(:focus-visible)')
      if (!busy && !document.hidden) step(1)
    }, SECONDS_PER_SLIDE * 1000)
    return () => clearInterval(timer)
  }, [playing, current, step])

  return (
    <div className="featured" ref={card} role="group" aria-label="Featured liveries">
      <div {...trackProps} role="region" aria-label="Featured liveries, use the arrow keys">
        {FEATURED.map((livery, i) => (
          <article key={livery.id} className="featured-slide" inert={i !== current}>
            <Link to={`/livery/${livery.id}`} tabIndex={-1} aria-hidden="true" draggable={false}>
              <Photo
                path={photoPath(livery)}
                large
                sizes="(min-width: 1001px) 59vw, 92vw"
                loading={i < 2 ? 'eager' : 'lazy'}
              />
            </Link>
            <div className="featured-info">
              <h3>
                <Link to={`/livery/${livery.id}`} draggable={false}>
                  {livery.name}
                </Link>
              </h3>
              <p>
                {livery.year}, {livery.photoCount} photos
              </p>
              <div className="tags">
                {(['team', 'game', 'class'] as const).map((type) => (
                  <Link key={type} to={filterUrl({ [type]: livery[type] })} draggable={false}>
                    {label(type, livery[type])}
                  </Link>
                ))}
                {livery.isItasha && (
                  <Link to={filterUrl({ itasha: true })} draggable={false}>
                    Itasha
                  </Link>
                )}
              </div>
              <Link to={`/livery/${livery.id}`} className="button" draggable={false}>
                View livery
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="featured-controls">
        <button
          type="button"
          className="arrow"
          aria-label="Previous livery"
          onClick={() => step(-1)}
        >
          <Icon name="left" />
        </button>
        {FEATURED.map((livery, i) => (
          <button
            key={livery.id}
            type="button"
            className="bar"
            aria-label={`Show ${livery.name}`}
            aria-current={i === current || undefined}
            onClick={() => go(i)}
          >
            <span />
          </button>
        ))}
        <button type="button" className="arrow" aria-label="Next livery" onClick={() => step(1)}>
          <Icon name="right" />
        </button>
        <button
          type="button"
          className="arrow featured-pause"
          aria-label={playing ? 'Pause' : 'Play'}
          onClick={() => setPlaying(!playing)}
        >
          <Icon name={playing ? 'pause' : 'play'} size={20} />
        </button>
      </div>
    </div>
  )
}
