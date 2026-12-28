import 'server-only'
import { getFolder } from './media'

// Temporary: projects are read from Cloudinary covers until content/projects.ts
// replaces this in phase 3.

const title = (filename: string) => {
  const words = filename.replace(/[-_]+/g, ' ')
  return words[0].toUpperCase() + words.slice(1)
}

const slugify = (filename: string) => filename.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export async function getProjects() {
  const { images } = await getFolder('work')
  return images.map((cover) => ({
    slug: slugify(cover.filename),
    title: title(cover.filename),
    folder: `work/${cover.filename}`,
    cover,
  }))
}
