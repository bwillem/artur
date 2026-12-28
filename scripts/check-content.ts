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
import { rentalPhotos } from '../content/rentals.ts'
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

function checkText(label: string, ...values: string[]) {
  if (values.some((value) => !value.trim())) problems.push(`${label} has empty text`)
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

checkVideo('Showreel', showreel)
for (const { slug, title, location, description = [], video } of projects) {
  checkText(`Project "${slug}"`, title, location, ...description)
  if (video) checkVideo(`Project "${slug}"`, video)
}

for (const { slug, name, groups } of gear) {
  checkText(`Gear category "${slug}"`, name, ...groups.map((group) => group.name))
  for (const { id, name, quantity } of groups.flatMap(({ items }) => items)) {
    checkText(`Gear item "${id}"`, name)
    if (quantity !== undefined && !(Number.isInteger(quantity) && quantity > 0)) {
      problems.push(`Gear item "${id}" has an invalid quantity: ${quantity}`)
    }
  }
}

const storyFolder = new URL('../content/stories/', import.meta.url)
for (const [index, { slug, title, date, excerpt }] of stories.entries()) {
  const file = new URL(`${slug}.mdx`, storyFolder)
  if (existsSync(file)) checkText(`Story file "${slug}.mdx"`, readFileSync(file, 'utf8'))
  else problems.push(`Story "${slug}" has no MDX file`)
  checkText(`Story "${slug}"`, title, excerpt)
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
for (const { publicId, alt, width, height } of photos) {
  if (!(width > 0 && height > 0)) problems.push(`Photo ${publicId} has no size`)
  if (!alt.trim()) problems.push(`Photo ${publicId} has no alt text`)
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
