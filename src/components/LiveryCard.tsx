import { Link } from 'react-router-dom'
import { Photo } from '@/components/Photo'
import { label, photoPath, type Livery } from '@/lib/liverylist'

export function LiveryCard({ livery }: { livery: Livery }) {
  return (
    <Link to={`/livery/${livery.id}`} className="card">
      <Photo
        path={photoPath(livery)}
        sizes="(min-width: 1290px) 403px, (min-width: 901px) 31vw, 46vw"
      />
      <span className="card-text">
        <b>{livery.name}</b>
        <span>{label('game', livery.game)}</span>
      </span>
    </Link>
  )
}
