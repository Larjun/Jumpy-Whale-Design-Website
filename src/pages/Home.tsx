import { Browse } from '@/components/Browse'
import { Featured } from '@/components/Featured'
import { Hero } from '@/components/Hero'

export function Home() {
  return (
    <main>
      <Hero />
      <div className="wrap wrap--wide">
        <section className="section">
          <h2>Featured</h2>
          <Featured />
        </section>
        <section className="section">
          <h2>Browse</h2>
          <Browse />
        </section>
        <section className="section">
          <h2>AI policy</h2>
          <div className="policy">
            <p>
              Generative AI will not be used on the final product, meaning any livery distributed or
              driven on track, unless said AI happens to be an image of Italian Brainrot, or
              something as utterly cursed beyond human imagination as Italian Brainrot, in which
              case it will be used as an itasha.
            </p>
            <p>
              Everything else, including regular decals, sponsors, design, anime characters, memes,
              people and pets, will be created by me or acquired through non-generative AI sources.
              I am a firm believer in human ability, and creating liveries is a way to exercise my
              ideas and passion for art and creation.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
