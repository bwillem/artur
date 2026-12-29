export type Photo = {
  /** Cloudinary public ID. */
  publicId: string
  /** Size of the original in pixels. */
  width: number
  height: number
  /** What the picture shows, for people who can't see it. */
  alt: string
}

export type VideoSource = {
  provider: 'youtube' | 'vimeo'
  id: string
  /** Set to false when the owner blocks embedding; the poster then links out. */
  embeddable?: boolean
}

export type Project = {
  slug: string
  title: string
  location: string
  /** Paragraphs. Leave out until there is approved copy. */
  description?: string[]
  /** Projects without a video are shown as "coming soon" and have no page. */
  video?: VideoSource
  /** The first photo is the cover. */
  photos: [Photo, ...Photo[]]
}

export type Story = {
  /** Also the page address and the name of the MDX file. */
  slug: string
  title: string
  /** YYYY-MM-DD, as first published. */
  date: string
  excerpt: string
  cover?: Photo
}

export type GearItem = {
  id: string
  name: string
  /** How many we own. Left out for consumables and items sold by request. */
  quantity?: number
  note?: string
}

export type GearGroup = { name: string; note?: string; items: GearItem[] }

export type GearCategory = { slug: string; name: string; groups: GearGroup[] }
