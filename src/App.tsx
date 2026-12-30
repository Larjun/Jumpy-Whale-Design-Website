import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LIVERIES, filtersFromUrl, label, type FilterType } from '@/lib/liverylist'
import { useSmoothScroll } from '@/lib/scroll'
import { Home } from '@/pages/Home'
import { Liveries } from '@/pages/Liveries'
import { LiveryDetail } from '@/pages/LiveryDetail'
import { NotFound } from '@/pages/NotFound'
import { Privacy } from '@/pages/Privacy'

/** Matches the titles that scripts/generate-pages.mjs writes into the built HTML. */
function pageTitle(pathname: string) {
  const [section, a, b] = pathname.split('/').filter(Boolean)
  if (!section) return 'Jumpy Whale Design: Sim Racing Liveries'
  let name: string | undefined
  if (section === 'liveries') {
    const filters = filtersFromUrl(a, b, '')
    if (filters) name = a ? label(a as FilterType, filters[a as FilterType]) : 'All liveries'
  }
  if (section === 'privacy' && !a) name = 'Privacy'
  if (section === 'livery') name = LIVERIES.find((l) => String(l.id) === a)?.name
  return `${name ?? 'Page not found'} | Jumpy Whale Design`
}

function App() {
  const { pathname } = useLocation()
  useSmoothScroll()

  useEffect(() => {
    document.title = pageTitle(pathname)
  }, [pathname])

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/liveries" element={<Liveries />} />
        <Route path="/liveries/:filterType/:filterValue" element={<Liveries />} />
        <Route path="/livery/:id" element={<LiveryDetail />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
