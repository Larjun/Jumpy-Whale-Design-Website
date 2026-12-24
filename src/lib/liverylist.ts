import csvText from '../livery_list.csv?raw'
import names from '@/data/names.json'

export type Livery = {
  id: number
  year: string
  name: string
  /** Codes from the list. Use `label` to get the name to show. */
  team: string
  game: string
  class: string
  isItasha: boolean
  photoName: string
  photoCount: number
  link?: string
  thumbnailImg: number
  isFeatured: boolean
}

function parseLiveryCsv(csv: string): Livery[] {
  const lines = csv.trim().split('\n')
  const headers = lines[0].split(',').map((h) => h.trim())
  return lines.slice(1).map((line) => {
    const values = line.split(',')
    const row = Object.fromEntries(headers.map((h, i) => [h, values[i]?.trim() ?? '']))
    return {
      id: Number(row.id),
      year: row.year,
      name: row.name,
      team: row.team,
      game: row.game,
      class: row.class,
      isItasha: row.isItasha === 'TRUE',
      photoName: row.photoName,
      photoCount: Number(row.photoCount),
      ...(row.link ? { link: row.link } : {}),
      thumbnailImg: Number(row.thumbnailImg),
      isFeatured: row.isFeatured === 'TRUE',
    }
  })
}

/** Every livery, newest first. */
export const LIVERIES: Livery[] = parseLiveryCsv(csvText).sort((a, b) => b.id - a.id)

export type FilterType = keyof typeof names.filters
export const FILTER_TYPES: FilterType[] = ['game', 'team', 'class']

/** Address slugs and their codes, such as { iracing: 'IR' }. */
const SLUGS: Record<FilterType, Record<string, string>> = names.filters
const LABELS: Record<FilterType, Record<string, string>> = {
  game: names.games,
  team: names.teams,
  class: names.classes,
}

/** The name to show for a code, such as "iRacing" for IR. */
export const label = (type: FilterType, code: string) => LABELS[type][code] ?? code

export const countText = (count: number) => `${count} ${count === 1 ? 'livery' : 'liveries'}`

/** Photo addresses on ImageKit, starting with the thumbnail. */
export function photoPaths(livery: Livery) {
  const numbers = Array.from({ length: livery.photoCount }, (_, i) => i + 1)
  return [livery.thumbnailImg, ...numbers.filter((n) => n !== livery.thumbnailImg)].map((n) =>
    photoPath(livery, n),
  )
}

export const photoPath = (livery: Livery, number = livery.thumbnailImg) =>
  `liveries/${livery.photoName}_${number}.jpg`

export type Filters = Record<FilterType, string> & { itasha: boolean }
export const NO_FILTERS: Filters = { game: '', team: '', class: '', itasha: false }

export const matches = (livery: Livery, filters: Filters) =>
  FILTER_TYPES.every((type) => !filters[type] || livery[type] === filters[type]) &&
  (!filters.itasha || livery.isItasha)

/** Codes that at least one livery uses, in the order of names.json. */
export const usedCodes = (type: FilterType) =>
  Object.values(SLUGS[type]).filter((code) => LIVERIES.some((l) => l[type] === code))

/** One filter gets its own address, such as /liveries/game/lmu. More are added after a "?". */
export function filterUrl(change: Partial<Filters>) {
  const filters = { ...NO_FILTERS, ...change }
  const parts = FILTER_TYPES.filter((type) => filters[type]).map((type) => {
    const slug = Object.entries(SLUGS[type]).find(([, code]) => code === filters[type])?.[0]
    return [type, slug ?? ''] as const
  })
  if (parts.length === 1 && !filters.itasha) return `/liveries/${parts[0].join('/')}`
  const query = new URLSearchParams([
    ...parts.map((p) => [...p]),
    ...(filters.itasha ? [['itasha', '1']] : []),
  ])
  return query.size ? `/liveries?${query}` : '/liveries'
}

/** Reads the filters back from the address, or null if it names a filter that doesn't exist. */
export function filtersFromUrl(
  type: string | undefined,
  value: string | undefined,
  search: string,
) {
  const filters = { ...NO_FILTERS }
  const query = new URLSearchParams(search)
  for (const t of FILTER_TYPES) filters[t] = SLUGS[t][query.get(t) ?? ''] ?? ''
  filters.itasha = query.get('itasha') === '1'
  if (type !== undefined) {
    const code = SLUGS[type as FilterType]?.[value?.toLowerCase() ?? '']
    if (!code) return null
    filters[type as FilterType] = code
  }
  return filters
}

/**
 * The liveries most like this one. An itasha match counts most, then team, then a rarer class,
 * then game. Nearly every car is a GT3, so matching on that says nothing. Ties go to the
 * closest number, which is usually the livery made around the same time.
 */
export function similarLiveries(livery: Livery, count = 3) {
  const score = (other: Livery) =>
    (livery.isItasha && other.isItasha ? 4 : 0) +
    (other.team === livery.team ? 3 : 0) +
    (other.class === livery.class && livery.class !== 'GT3' ? 2 : 0) +
    (other.game === livery.game ? 1 : 0)
  return LIVERIES.filter((l) => l !== livery)
    .sort(
      (a, b) =>
        score(b) - score(a) ||
        Math.abs(a.id - livery.id) - Math.abs(b.id - livery.id) ||
        b.id - a.id,
    )
    .slice(0, count)
}
