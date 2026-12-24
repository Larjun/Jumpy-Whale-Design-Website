import { Link } from 'react-router-dom'
import sahur800 from '@/assets/notFound/ttts-800.webp'
import sahur1600 from '@/assets/notFound/ttts-1600.webp'

export function NotFound() {
  return (
    <main className="wrap not-found">
      <h1>404</h1>
      <p>This livery doesn’t exist, so enjoy a cursed image of Tung Tung Tung Sahur.</p>
      <Link to="/liveries" className="button button--main">
        See all liveries
      </Link>
      <img
        src={sahur1600}
        srcSet={`${sahur800} 800w, ${sahur1600} 1600w`}
        sizes="(min-width: 1290px) 1240px, 96vw"
        width={1600}
        height={900}
        alt="Ferrari with Tung Tung Tung Sahur, a wooden figure holding a bat, painted on the door"
      />
    </main>
  )
}
