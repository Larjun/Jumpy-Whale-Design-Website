import { Link } from 'react-router-dom'

export function NotFound({ what = 'Page' }: { what?: string }) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1>{what} not found</h1>
      <Link to="/liveries" className="underline">
        See all liveries
      </Link>
    </main>
  )
}
