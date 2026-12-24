import { useParams } from 'react-router-dom'
import { LiveryCard } from '@/components/LiveryCard'
import { PhotoViewer } from '@/components/PhotoViewer'
import { FILTER_TYPES, LIVERIES, label, photoPaths, similarLiveries } from '@/lib/liverylist'
import { NotFound } from '@/pages/NotFound'

const siteName = (link: string) =>
  link.includes('tradingpaints.com') ? 'Trading Paints' : 'Race Control'

export function LiveryDetail() {
  const { id } = useParams()
  const livery = LIVERIES.find((l) => String(l.id) === id)
  if (!livery) return <NotFound />

  const details = [
    label('team', livery.team),
    ...FILTER_TYPES.filter((type) => type !== 'team').map((type) => label(type, livery[type])),
    ...(livery.isItasha ? ['Itasha'] : []),
    livery.year,
  ]

  return (
    <main className="wrap page">
      <div className="livery-top">
        <div>
          <h1>{livery.name}</h1>
          <p>{details.join(', ')}</p>
        </div>
        {livery.link && (
          <a className="button" href={livery.link} target="_blank" rel="noreferrer">
            Get it on {siteName(livery.link)}
          </a>
        )}
      </div>
      <PhotoViewer key={livery.id} name={livery.name} photos={photoPaths(livery)} />
      <section className="section">
        <h2>More liveries</h2>
        <div className="grid grid--more">
          {similarLiveries(livery).map((other) => (
            <LiveryCard key={other.id} livery={other} />
          ))}
        </div>
      </section>
    </main>
  )
}
