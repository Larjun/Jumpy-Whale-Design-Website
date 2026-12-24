import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { LiveryCard } from '@/components/LiveryCard'
import {
  FILTER_TYPES,
  LIVERIES,
  NO_FILTERS,
  countText,
  filterUrl,
  filtersFromUrl,
  label,
  matches,
  usedCodes,
  type Filters,
} from '@/lib/liverylist'
import { NotFound } from '@/pages/NotFound'

const TITLES = { game: 'Game', team: 'Team', class: 'Class' }

/** The gallery. The filters live in the address, so a filtered page can be shared. */
export function Liveries() {
  const { filterType, filterValue } = useParams()
  const { search } = useLocation()
  const navigate = useNavigate()

  const filters = filtersFromUrl(filterType, filterValue, search)
  if (!filters) return <NotFound />

  const shown = LIVERIES.filter((l) => matches(l, filters))
  const change = (changes: Partial<Filters>) =>
    navigate(filterUrl({ ...filters, ...changes }), { replace: true, state: { keepScroll: true } })

  return (
    <main className="wrap page">
      <h1>Liveries</h1>
      <div className="filters">
        {FILTER_TYPES.map((type) => (
          <label key={type}>
            {TITLES[type]}
            <select value={filters[type]} onChange={(e) => change({ [type]: e.target.value })}>
              <option value="">All</option>
              {usedCodes(type).map((code) => (
                <option key={code} value={code}>
                  {label(type, code)} (
                  {LIVERIES.filter((l) => matches(l, { ...filters, [type]: code })).length})
                </option>
              ))}
            </select>
          </label>
        ))}
        <label className="checkbox">
          <input
            type="checkbox"
            checked={filters.itasha}
            onChange={(e) => change({ itasha: e.target.checked })}
          />
          Itasha only
        </label>
      </div>

      <div className="count">
        <span role="status">{countText(shown.length)}</span>
        {filterUrl(filters) !== '/liveries' && (
          <button type="button" onClick={() => change(NO_FILTERS)}>
            Clear filters
          </button>
        )}
        {filters.game === 'IR' && (
          <a href="https://www.tradingpaints.com/profile/1242280/Arjun-Lakshmi-Narasimhan2">
            My Trading Paints profile
          </a>
        )}
      </div>

      {shown.length > 0 ? (
        <div className="grid">
          {shown.map((livery) => (
            <LiveryCard key={livery.id} livery={livery} />
          ))}
        </div>
      ) : (
        <p>No liveries match those filters.</p>
      )}
    </main>
  )
}
