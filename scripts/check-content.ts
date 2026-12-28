/**
 * Checks content/ for mistakes the type system can't see: duplicate slugs and
 * ids, empty text, missing story files and photos that aren't on Cloudinary.
 * Runs before every build. Node runs this file directly, so imports are
 * relative and include the file extension.
 */
import { existsSync, readdirSync } from 'node:fs'
import { gear } from '../content/gear.ts'
import { pagePhotos } from '../content/photos.ts'
import { projects } from '../content/projects.ts'
import { rentalPhotos } from '../content/rentals.ts'
import { stories } from '../content/stories/index.ts'
import type { Photo } from '../content/types.ts'

const problems: string[] = []

function checkUnique(label: string, values: string[]) {
  const seen = new Set<string>()
  for (const value of values) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) problems.push(`${label} "${value}" is not a valid slug`)
    if (seen.has(value)) problems.push(`${label} "${value}" is used twice`)
    seen.add(value)
  }
}

checkUnique('Project', projects.map(({ slug }) => slug))
checkUnique('Story', stories.map(({ slug }) => slug))
checkUnique('Gear category', gear.map(({ slug }) => slug))
checkUnique(
  'Gear item',
  gear.flatMap(({ groups }) => groups.flatMap(({ items }) => items.map(({ id }) => id))),
)

const storyFolder = new URL('../content/stories/', import.meta.url)
for (const { slug, date } of stories) {
  if (!existsSync(new URL(`${slug}.mdx`, storyFolder))) problems.push(`Story "${slug}" has no MDX file`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    problems.push(`Story "${slug}" has an invalid date: ${date}`)
  }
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
for (const { publicId, alt } of photos) {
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
