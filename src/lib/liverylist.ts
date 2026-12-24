import csvText from '../livery_list.csv?raw'
import names from '@/data/names.json'

export type Livery = {
  id: number
  name: string
  /** Team and game codes from the list, and the names to show for them. */
  teamCode: string
  gameCode: string
  team: string
  game: string
  isItasha: boolean
  photoName: string
  photoCount: number
  link?: string
  thumbnailImg: number
  isFeatured: boolean
}

const TEAMS: Record<string, string> = names.teams
const GAMES: Record<string, string> = names.games

function parseLiveryCsv(csv: string): Livery[] {
  const lines = csv.trim().split('\n')
  const headers = lines[0].split(',').map((h) => h.trim())
  return lines.slice(1).map((line) => {
    const values = line.split(',')
    const row = Object.fromEntries(headers.map((h, i) => [h, values[i]?.trim() ?? '']))
    return {
      id: Number(row.id),
      name: row.name,
      teamCode: row.team,
      gameCode: row.game,
      team: TEAMS[row.team] ?? row.team,
      game: GAMES[row.game] ?? row.game,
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

/** The liveries and name for an address like /liveries/team/srt, or null if there is no such filter. */
export function filterLiveries(type?: string, value?: string) {
  const codes: Record<string, string> | undefined = names.filters[type as FilterType]
  const code = codes?.[value?.toLowerCase() ?? '']
  if (!code) return null
  return type === 'game'
    ? { name: GAMES[code], liveries: LIVERIES.filter((l) => l.gameCode === code) }
    : { name: TEAMS[code], liveries: LIVERIES.filter((l) => l.teamCode === code) }
}
