import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { filterLiveries, LIVERIES } from '@/lib/liverylist'
import { Home } from '@/pages/Home'
import { Liveries } from '@/pages/Liveries'
import { LiveryDetail } from '@/pages/LiveryDetail'
import { NotFound } from '@/pages/NotFound'

/** Matches the titles that scripts/generate-pages.mjs writes into the built HTML. */
function pageTitle(pathname: string) {
  const [section, a, b] = pathname.split('/').filter(Boolean)
  if (!section) return 'Jumpy Whale Design: Sim Racing Liveries'
  let name: string | undefined
  if (section === 'liveries') name = a ? filterLiveries(a, b)?.name : 'All liveries'
  if (section === 'livery') name = LIVERIES.find((l) => l.id === Number(a))?.name
  return `${name ?? 'Page not found'} | Jumpy Whale Design`
}

function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = pageTitle(pathname)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      {pathname !== '/' && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/liveries" element={<Liveries />} />
        <Route path="/liveries/:filterType/:filterValue" element={<Liveries />} />
        <Route path="/livery/:id" element={<LiveryDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
