// Writes a real HTML file per page into dist/ after the build, each with its own title,
// description and share image. Discord and other link previews don't run JavaScript, so
// they only see what is in these files. Visitors still get the normal app.
//
// Also writes 404.html, which Vercel serves (with a 404 status) for unknown addresses.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dist = path.join(root, 'dist')
const read = (file) => readFileSync(path.join(root, file), 'utf8')

const SITE_URL = 'https://design.jumpywhale.com'
/** The photo jwd_lmu_lilsniffer_1_3 with the logo on it. Pages about particular liveries use their own photo. */
const HOME_IMAGE = `${SITE_URL}/share-image.jpg`

const endpoint = read('.env').match(/VITE_IMAGEKIT_API_ENDPOINT\s*=\s*"?([^"\n]+)"?/)?.[1]
if (!endpoint) throw new Error('VITE_IMAGEKIT_API_ENDPOINT not found in .env')

const names = JSON.parse(read('src/data/names.json'))
const template = readFileSync(path.join(dist, 'index.html'), 'utf8')

const [headerLine, ...lines] = read('src/livery_list.csv').trim().split('\n')
const headers = headerLine.split(',').map((h) => h.trim())
const liveries = lines
  .map((line) => {
    const values = line.split(',')
    return Object.fromEntries(headers.map((h, i) => [h, values[i]?.trim() ?? '']))
  })
  .sort((a, b) => b.id - a.id)

const thumbnail = (livery) =>
  `${endpoint.replace(/\/$/, '')}/liveries/${livery.photoName}_${livery.thumbnailImg}.jpg?tr=w-1200,h-630,q-80,f-jpg`
const escape = (text) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

/** Fills the page's own tags into the built index.html and saves it. */
function writePage(file, { url, title, description, image }) {
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    ...(url === undefined
      ? ['<meta name="robots" content="noindex" />']
      : [
          `<link rel="canonical" href="${SITE_URL}${url}" />`,
          `<meta property="og:url" content="${SITE_URL}${url}" />`,
        ]),
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Jumpy Whale Design" />',
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  ]
  const target = path.join(dist, file)
  mkdirSync(path.dirname(target), { recursive: true })
  writeFileSync(
    target,
    template.replace(/<title>.*?<\/title>/s, () => tags.join('\n    ')),
  )
}

const siteDescription = 'Custom sim racing liveries for iRacing, ACC, Le Mans Ultimate and more.'

writePage('index.html', {
  url: '/',
  title: 'Jumpy Whale Design: Sim Racing Liveries',
  description: siteDescription,
  image: HOME_IMAGE,
})

writePage('liveries/index.html', {
  url: '/liveries',
  title: 'All liveries | Jumpy Whale Design',
  description: `${liveries.length} sim racing liveries by Jumpy Whale Design.`,
  image: HOME_IMAGE,
})

const labels = { game: names.games, team: names.teams, class: names.classes }
for (const [type, codes] of Object.entries(names.filters)) {
  for (const [slug, code] of Object.entries(codes)) {
    const matches = liveries.filter((l) => l[type] === code)
    if (!matches.length) continue
    const name = labels[type][code]
    writePage(`liveries/${type}/${slug}/index.html`, {
      url: `/liveries/${type}/${slug}`,
      title: `${name} | Jumpy Whale Design`,
      description: `${matches.length} ${name} ${matches.length === 1 ? 'livery' : 'liveries'} by Jumpy Whale Design.`,
      image: thumbnail(matches[0]),
    })
  }
}

for (const livery of liveries) {
  writePage(`livery/${livery.id}/index.html`, {
    url: `/livery/${livery.id}`,
    title: `${livery.name} | Jumpy Whale Design`,
    description: `View photos on Jumpy Whale Design.`,
    image: thumbnail(livery),
  })
}

writePage('privacy/index.html', {
  url: '/privacy',
  title: 'Privacy | Jumpy Whale Design',
  description: "What this site counts when you visit, and what it doesn't.",
  image: HOME_IMAGE,
})

writePage('404.html', {
  title: 'Page not found | Jumpy Whale Design',
  description: siteDescription,
  image: HOME_IMAGE,
})

console.log(`generate-pages: wrote pages for ${liveries.length} liveries, the filters and 404`)
