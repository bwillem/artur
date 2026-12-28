import type { Photo } from './types'

export const rentals = {
  company: 'Thinkfarm Production Rentals Ltd.',
  regions: ['Okanagan-Similkameen', 'Thompson-Nicola', 'Kootenay'],
  brands: [
    'Teradek',
    'SmallHD',
    'Matthews Studio Equipment',
    'Aputure',
    'Dana Dolly',
    'Sachtler',
    'Kupo',
    'Proaim',
  ],
  truck: {
    name: 'Isuzu NQR Cube',
    specs: [
      { label: 'Weight capacity', value: '5 ton' },
      { label: 'Dimensions', value: '22’ L x 10’ W x 14’ H' },
      { label: 'Fuel', value: 'Diesel (turbo)' },
      { label: 'Features', value: 'Hydraulic floor, A/C, cube heater' },
    ],
  },
  services: [
    '5-ton grip and lighting truck package',
    'On-location equipment delivery, load-in and striking',
    'Customizable equipment packages',
    'Cube truck driver, grip or swing',
  ],
  requirements: {
    withoutCrew: ['Certificate of insurance', 'Valid driver’s licence'],
    insuranceLink: {
      label: 'Front Row Insurance',
      href: 'https://www.frontrowinsurance.com/en/film-production-insurance',
    },
  },
}

export const rentalPhotos: Photo[] = [
  {
    publicId: 'thinkfarm/rentals/01',
    alt: 'Cases, stands and lighting gear arranged on a dark studio floor',
  },
  {
    publicId: 'thinkfarm/rentals/02',
    alt: 'Rental equipment stacked in a studio under a soft overhead light',
  },
  {
    publicId: 'thinkfarm/rentals/03',
    alt: 'Dana Dolly platform on its rails',
  },
  {
    publicId: 'thinkfarm/rentals/04',
    alt: 'Inside the truck, with cables, clamps and stands hung along both walls',
  },
  {
    publicId: 'thinkfarm/rentals/05',
    alt: 'The open back of the truck with its ramp down, showing shelves of grip gear',
  },
  {
    publicId: 'thinkfarm/rentals/06',
    alt: 'Front corner of the Isuzu grip and lighting truck',
  },
  {
    publicId: 'thinkfarm/rentals/07',
    alt: 'Side view of the truck beneath a large lit overhead silk',
  },
  {
    publicId: 'thinkfarm/rentals/08',
    alt: 'The five-ton truck in a dark studio, lit from above',
  },
]
