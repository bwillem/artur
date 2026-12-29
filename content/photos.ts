import type { Photo } from './types'

/** Photos for the contact, services and non-profit pages. */
export const pagePhotos = {
  contact: {
    publicId: 'thinkfarm/pages/contact',
    width: 2560,
    height: 1707,
    alt: 'A photographer showing a camera to a group of children beside a bright window',
  },
  services: {
    publicId: 'thinkfarm/pages/services',
    width: 2500,
    height: 1650,
    alt: 'Art Gajda filming while children run alongside him',
  },
  congo: {
    publicId: 'thinkfarm/nonprofit/congo',
    width: 2048,
    height: 1365,
    alt: 'A child in a checked dress holding an orange flower behind a concrete pillar',
  },
  myanmar: {
    publicId: 'thinkfarm/nonprofit/myanmar',
    width: 2048,
    height: 1365,
    alt: 'A girl with thanaka on her cheeks looking past a man in the foreground',
  },
  liberia: {
    publicId: 'thinkfarm/nonprofit/liberia',
    width: 2048,
    height: 1365,
    alt: 'A smiling girl in a red T-shirt in front of a blackboard',
  },
  onLocation: {
    publicId: 'thinkfarm/nonprofit/on-location',
    width: 1440,
    height: 1440,
    alt: 'Children gathered around a crouching photographer on a palm-lined beach',
  },
} satisfies Record<string, Photo>
