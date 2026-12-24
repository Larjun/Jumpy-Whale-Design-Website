import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@/components/Icon'
import { LIVERIES, countText } from '@/lib/liverylist'
import { scrollToElement } from '@/lib/scroll'
import bmw1100 from '@/assets/hero/bmw-1100.webp'
import bmw1700 from '@/assets/hero/bmw-1700.webp'
import bmw2400 from '@/assets/hero/bmw-2400.webp'
import bmw3440 from '@/assets/hero/bmw-3440.webp'

/** The photo is cropped to keep the car beside the logo. The numbers for that are in index.css. */
export function Hero() {
  const hero = useRef<HTMLElement>(null)
  return (
    <section className="hero" ref={hero}>
      <div className="hero-photo">
        <picture>
          <source
            media="(max-width: 760px)"
            sizes="215vw"
            srcSet={`${bmw1100} 1100w, ${bmw1700} 1700w`}
          />
          <img
            src={bmw2400}
            srcSet={`${bmw1700} 1700w, ${bmw2400} 2400w, ${bmw3440} 3440w`}
            sizes="155vw"
            width={3440}
            height={1440}
            alt="Jumpy Whale Design BMW M Hybrid V8 in turquoise, blue and black"
            fetchPriority="high"
          />
        </picture>
      </div>
      <div className="hero-text">
        <h1 className="hero-logo" id="hero-logo">
          <img src="/logo/jwd_turq.svg" alt="Jumpy Whale Design" />
        </h1>
        <div className="hero-intro">
          <p>Custom sim racing liveries for iRacing, ACC, Le Mans Ultimate and more.</p>
          <Link to="/liveries" className="button button--main">
            See all {countText(LIVERIES.length)}
          </Link>
        </div>
      </div>
      <button
        type="button"
        className="hero-down"
        aria-label="Scroll to featured liveries"
        onClick={() => {
          const next = hero.current?.nextElementSibling
          if (next instanceof HTMLElement) scrollToElement(next)
        }}
      >
        <Icon name="down" size={36} />
      </button>
    </section>
  )
}
