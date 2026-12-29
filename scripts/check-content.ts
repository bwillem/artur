/**
 * Checks content/ for mistakes the type system can't see: duplicate slugs and
 * ids, empty text, malformed dates, video ids and quantities, missing story
 * files, and photos that aren't on Cloudinary.
 * Runs before every build. Node runs this file directly, so imports are
 * relative and include the file extension.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { gear } from '../content/gear.ts'
import { pagePhotos } from '../content/photos.ts'
import { projects, showreel } from '../content/projects.ts'
import { rentalPhotos, rentals } from '../content/rentals.ts'
import { navigation, site, socialLinks } from '../content/site.ts'
import { stories } from '../content/stories/index.ts'
import type { Photo, VideoSource } from '../content/types.ts'

const problems: string[] = []

function checkUnique(label: string, values: string[]) {
  const seen = new Set<string>()
  for (const value of values) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) problems.push(`${label} "${value}" is not a valid slug`)
    if (seen.has(value)) problems.push(`${label} "${value}" is used twice`)
    seen.add(value)
  }
}

/** Reports blank strings anywhere inside a value, with the path to each one. */
function checkText(path: string, value: unknown) {
  if (typeof value === 'string') {
    if (!value.trim()) problems.push(`${path} is empty`)
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) checkText(`${path}.${key}`, child)
  }
}

function checkVideo(label: string, { provider, id }: VideoSource) {
  const format = provider === 'youtube' ? /^[\w-]{11}$/ : /^\d+$/
  if (!format.test(id)) problems.push(`${label} has an invalid ${provider} id: ${id}`)
}

function isRealDate(date: string) {
  const time = Date.parse(`${date}T00:00:00Z`)
  // Impossible days such as 31 February roll over, so compare the round trip.
  return !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === date
}

checkUnique('Project', projects.map(({ slug }) => slug))
checkUnique('Story', stories.map(({ slug }) => slug))
checkUnique('Gear category', gear.map(({ slug }) => slug))
checkUnique(
  'Gear item',
  gear.flatMap(({ groups }) => groups.flatMap(({ items }) => items.map(({ id }) => id))),
)

checkText('content', {
  gear,
  navigation,
  pagePhotos,
  projects,
  rentalPhotos,
  rentals,
  site,
  socialLinks,
  stories,
})

checkVideo('Showreel', showreel)
for (const { slug, video } of projects) {
  if (video) checkVideo(`Project "${slug}"`, video)
}

for (const { id, quantity } of gear.flatMap(({ groups }) => groups.flatMap(({ items }) => items))) {
  if (quantity !== undefined && !(Number.isInteger(quantity) && quantity > 0)) {
    problems.push(`Gear item "${id}" has an invalid quantity: ${quantity}`)
  }
}

const storyFolder = new URL('../content/stories/', import.meta.url)
for (const [index, { slug, date }] of stories.entries()) {
  const file = new URL(`${slug}.mdx`, storyFolder)
  if (existsSync(file)) checkText(`${slug}.mdx`, readFileSync(file, 'utf8'))
  else problems.push(`Story "${slug}" has no MDX file`)
  if (!isRealDate(date)) problems.push(`Story "${slug}" has an invalid date: ${date}`)
  if (index > 0 && date > stories[index - 1].date) problems.push(`Story "${slug}" is out of order`)
}
for (const file of readdirSync(storyFolder).filter((name) => name.endsWith('.mdx'))) {
  if (!stories.some(({ slug }) => `${slug}.mdx` === file)) problems.push(`${file} is not listed in stories/index.ts`)
}

const photos: Photo[] = [
  ...projects.flatMap((project) => project.photos),
  ...stories.flatMap(({ cover }) => cover ?? []),
  ...rentalPhotos,
  ...Object.values(pagePhotos),
]
for (const { publicId, width, height } of photos) {
  if (!(width > 0 && height > 0)) problems.push(`Photo ${publicId} has no size`)
}

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
if (!cloudName) problems.push('NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is not set')

/** Returns a problem, or undefined when the photo exists. Retries network trouble. */
async function checkPhoto(publicId: string, attempts = 3): Promise<string | undefined> {
  const url = `https://res.cloudinary.com/${cloudName}/image/upload/${publicId}`
  let reason = ''
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(10_000) })
      if (response.ok) return
      reason = `HTTP ${response.status}`
      if (response.status === 404) break
    } catch (error) {
      reason = String(error)
    }
  }
  return `Photo ${publicId} could not be loaded: ${reason}`
}

if (cloudName) {
  const publicIds = [...new Set(photos.map(({ publicId }) => publicId))]
  const results = await Promise.all(publicIds.map((publicId) => checkPhoto(publicId)))
  problems.push(...results.filter((result) => result !== undefined))
  console.log(`Checked ${publicIds.length} photos, ${projects.length} projects and ${stories.length} stories.`)
}

if (problems.length > 0) {
  console.error(`Content problems:\n${problems.map((problem) => `- ${problem}`).join('\n')}`)
  process.exit(1)
}
