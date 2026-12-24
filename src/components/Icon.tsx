/** The site's own icons: thick lines and square corners, to suit the logo. */
const PATHS = {
  left: 'M15 4 7 12l8 8',
  right: 'M9 4l8 8-8 8',
  down: 'M3 4l9 8 9-8M3 12l9 8 9-8',
  expand: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  close: 'M5 5l14 14M19 5 5 19',
  pause: 'M8 5v14M16 5v14',
  play: 'M7 4.5v15L19 12z',
}

export function Icon({ name, size = 24 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
