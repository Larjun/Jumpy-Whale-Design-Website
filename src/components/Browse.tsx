import { Link } from 'react-router-dom'
import { LIVERIES, filterUrl, label, type FilterType } from '@/lib/liverylist'
import accLogo from '@/assets/game/acc_logo.svg'
import iracingLogo from '@/assets/game/iracing_logo.svg'
import lmuLogo from '@/assets/game/lmu_logo.svg'
import dtsLogo from '@/assets/teams/dts_logo.png'
import mhrLogo from '@/assets/teams/mhr_logo.svg'
import srtLogo from '@/assets/teams/srt_logo.svg'

const TILES: { type: FilterType; code: string; logo: string }[] = [
  { type: 'game', code: 'LMU', logo: lmuLogo },
  { type: 'game', code: 'ACC', logo: accLogo },
  { type: 'game', code: 'IR', logo: iracingLogo },
  { type: 'team', code: 'JWD', logo: '/logo/jwd_turq.svg' },
  { type: 'team', code: 'SRT', logo: srtLogo },
  { type: 'team', code: 'MHR', logo: mhrLogo },
  { type: 'team', code: 'DTS', logo: dtsLogo },
]

export function Browse() {
  return (
    <div className="browse">
      {TILES.map(({ type, code, logo }) => (
        <Link key={code} to={filterUrl({ [type]: code })} className={`browse-${type}`}>
          <img src={logo} alt="" />
          <span>
            {label(type, code)} <small>{LIVERIES.filter((l) => l[type] === code).length}</small>
          </span>
        </Link>
      ))}
    </div>
  )
}
