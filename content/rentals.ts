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
  ],
  included: ['Camera production cart'],
  personnel: [
    'Cube truck driver, grip or swing',
    'Producer',
    'Director of photography',
    'Gaffer',
    'Location sound',
    'Camera operator',
    'Locations',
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
    width: 2560,
    height: 1707,
    alt: 'Cases, stands and lighting gear arranged on a dark studio floor',
  },
  {
    publicId: 'thinkfarm/rentals/02',
    width: 2560,
    height: 1707,
    alt: 'Rental equipment stacked in a studio under a soft overhead light',
  },
  {
    publicId: 'thinkfarm/rentals/03',
    width: 2560,
    height: 1707,
    alt: 'Dana Dolly platform on its rails',
  },
  {
    publicId: 'thinkfarm/rentals/04',
    width: 2560,
    height: 1707,
    alt: 'Inside the truck, with cables, clamps and stands hung along both walls',
  },
  {
    publicId: 'thinkfarm/rentals/05',
    width: 2560,
    height: 1707,
    alt: 'The open back of the truck with its ramp down, showing shelves of grip gear',
  },
  {
    publicId: 'thinkfarm/rentals/06',
    width: 2560,
    height: 1707,
    alt: 'Front corner of the Isuzu grip and lighting truck',
  },
  {
    publicId: 'thinkfarm/rentals/07',
    width: 2560,
    height: 1707,
    alt: 'Side view of the truck beneath a large lit overhead silk',
  },
  {
    publicId: 'thinkfarm/rentals/08',
    width: 2560,
    height: 1707,
    alt: 'The five-ton truck in a dark studio, lit from above',
  },
]
