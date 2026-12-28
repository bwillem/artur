import type { Photo } from './types'

/** Photos for the contact, services and non-profit pages. */
export const pagePhotos = {
  contact: {
    publicId: 'thinkfarm/pages/contact',
    alt: 'A photographer showing a camera to a group of children beside a bright window',
  },
  services: {
    publicId: 'thinkfarm/pages/services',
    alt: 'Art Gajda filming while children run alongside him',
  },
  congo: {
    publicId: 'thinkfarm/nonprofit/congo',
    alt: 'A child in a checked dress holding an orange flower behind a concrete pillar',
  },
  myanmar: {
    publicId: 'thinkfarm/nonprofit/myanmar',
    alt: 'A girl with thanaka on her cheeks looking past a man in the foreground',
  },
  liberia: {
    publicId: 'thinkfarm/nonprofit/liberia',
    alt: 'A smiling girl in a red T-shirt in front of a blackboard',
  },
  onLocation: {
    publicId: 'thinkfarm/nonprofit/on-location',
    alt: 'Children gathered around a crouching photographer on a palm-lined beach',
  },
} satisfies Record<string, Photo>
