import type { Project, VideoSource } from './types'

// The 2024 showreel (ejUo5vxf6U8) is newer, but its embedding is turned off.
export const showreel: VideoSource = { provider: 'youtube', id: '2qgqK_ldSA0' }

// In display order.
export const projects: Project[] = [
  {
    slug: 'nyankunde',
    title: 'Nyankunde',
    location: 'Democratic Republic of Congo',
    video: { provider: 'youtube', id: 'sYbqTWUbGI0' },
    photos: [
      {
        publicId: 'thinkfarm/projects/nyankunde/01',
        width: 2560,
        height: 1707,
        alt: 'A man standing in a red-brown river holding a green basin',
      },
      {
        publicId: 'thinkfarm/projects/nyankunde/02',
        width: 2560,
        height: 1707,
        alt: 'A boy holding a model house with a small solar panel for a roof',
      },
      {
        publicId: 'thinkfarm/projects/nyankunde/03',
        width: 2560,
        height: 1707,
        alt: 'A young boy leaning toward the camera',
      },
      {
        publicId: 'thinkfarm/projects/nyankunde/04',
        width: 2560,
        height: 1707,
        alt: 'A smiling boy resting his arm on a hospital bed',
      },
      {
        publicId: 'thinkfarm/projects/nyankunde/05',
        width: 2560,
        height: 1707,
        alt: 'An ultrasound image on a tablet during a pregnancy scan',
      },
      {
        publicId: 'thinkfarm/projects/nyankunde/06',
        width: 2560,
        height: 1707,
        alt: 'Three surgeons in blue gowns operating under a bright lamp',
      },
      {
        publicId: 'thinkfarm/projects/nyankunde/07',
        width: 2560,
        height: 1707,
        alt: 'A surgical team at work behind a tray of instruments',
      },
      {
        publicId: 'thinkfarm/projects/nyankunde/08',
        width: 2560,
        height: 1707,
        alt: 'Four young men sitting together in a hospital ward',
      },
    ],
  },
  {
    slug: 'both-ends-of-the-leash',
    title: 'Both Ends of the Leash',
    location: 'Colorado, USA',
    description: [
      'The Street Dog Coalition is a Colorado-based non-profit serving people and their pets who are at risk of, or may be experiencing, homelessness. A dedicated fleet of veterinarians and volunteers from all walks of life address the difficult issue of living on the street.',
      'They approach their work with compassion and unconditional love, treating everyone at their street clinics with dignity and respect. Listening to one another’s stories allows us to understand our situations better, and allows us to take care of one another. Wherever there’s a pet and a person, there’s a home.',
    ],
    video: { provider: 'youtube', id: '4nk-xSFcIoc', embeddable: false },
    photos: [
      {
        publicId: 'thinkfarm/projects/both-ends-of-the-leash/01',
        width: 2560,
        height: 1707,
        alt: 'A man with two small dogs tucked into his jacket',
      },
      {
        publicId: 'thinkfarm/projects/both-ends-of-the-leash/02',
        width: 2560,
        height: 1707,
        alt: 'A smiling woman in a Street Dog Coalition sweatshirt under a bare tree',
      },
    ],
  },
  {
    slug: 'tatu',
    title: 'Tatu: Clean Water for Haiti',
    location: 'Haiti',
    video: { provider: 'youtube', id: 'bQ64wSLGoGM' },
    photos: [
      {
        publicId: 'thinkfarm/projects/tatu/01',
        width: 2048,
        height: 1365,
        alt: 'A girl standing beside a turquoise concrete water filter',
      },
      {
        publicId: 'thinkfarm/projects/tatu/02',
        width: 2048,
        height: 1365,
        alt: 'Black and white portrait of an older woman in a cap',
      },
      {
        publicId: 'thinkfarm/projects/tatu/03',
        width: 2048,
        height: 1259,
        alt: 'Four children laughing in the doorway of a house',
      },
      {
        publicId: 'thinkfarm/projects/tatu/04',
        width: 2048,
        height: 1365,
        alt: 'A girl leaning against a rough plaster wall',
      },
    ],
  },
  {
    slug: 'a-normal-life',
    title: 'A Normal Life',
    location: 'Angola',
    description: [
      'Doctors Daniel and Priscila Cummings and their three children have committed their lives to serving those in need in Kalukembe, a rural region of Angola. Driven by their passion for medicine and their faith in God, the family encounters the full weight of the hardship that often accompanies the practice of medicine.',
      'Amid moments of despair and grief, the Cummings have found a life in a community filled with hope and love on this spiritual journey of compassion.',
    ],
    video: { provider: 'youtube', id: 'CN0Q7HrLgGI' },
    photos: [
      {
        publicId: 'thinkfarm/projects/a-normal-life/01',
        width: 2048,
        height: 1365,
        alt: 'A girl with curly hair standing among a group of other children',
      },
      {
        publicId: 'thinkfarm/projects/a-normal-life/02',
        width: 2048,
        height: 1365,
        alt: 'A child with bandages around the head, arm and chest sitting on a hospital bed',
      },
      {
        publicId: 'thinkfarm/projects/a-normal-life/03',
        width: 2048,
        height: 1365,
        alt: 'A health worker in a dim office lined with patient files',
      },
    ],
  },
  {
    slug: 'life-is-dynamic',
    title: 'Life is Dynamic',
    location: 'Liberia',
    video: { provider: 'vimeo', id: '448774063', embeddable: false },
    photos: [
      {
        publicId: 'thinkfarm/projects/life-is-dynamic/01',
        width: 2048,
        height: 1365,
        alt: 'A girl swinging a cloth beside a tree',
      },
      {
        publicId: 'thinkfarm/projects/life-is-dynamic/02',
        width: 2048,
        height: 1365,
        alt: 'A child asleep on a mattress with a football on the floor',
      },
    ],
  },
  {
    slug: 'hospital-yojoa',
    title: 'Hospital Yojoa',
    location: 'Honduras',
    video: { provider: 'youtube', id: 'BG0GYiCUZ7c' },
    photos: [
      {
        publicId: 'thinkfarm/projects/hospital-yojoa/01',
        width: 2560,
        height: 1073,
        alt: 'A small child eating outdoors in evening light',
      },
    ],
  },
  {
    slug: 'the-source',
    title: 'The Source: Clean Water for Haiti',
    location: 'Haiti',
    video: { provider: 'youtube', id: 'QLhMliXAQJk' },
    photos: [
      {
        publicId: 'thinkfarm/projects/the-source/01',
        width: 2048,
        height: 1365,
        alt: 'A girl in a doorway holding a metal cup',
      },
    ],
  },
  {
    slug: 'wilpattu',
    title: 'Wilpattu',
    location: 'Sri Lanka',
    photos: [
      {
        publicId: 'thinkfarm/projects/wilpattu/01',
        width: 2048,
        height: 1365,
        alt: 'A bee-eater perched on a thin branch',
      },
      {
        publicId: 'thinkfarm/projects/wilpattu/02',
        width: 2048,
        height: 1365,
        alt: 'A sandy track winding through forest',
      },
      {
        publicId: 'thinkfarm/projects/wilpattu/03',
        width: 2048,
        height: 1365,
        alt: 'A person carrying a bundle on their head through tall leaves',
      },
      {
        publicId: 'thinkfarm/projects/wilpattu/04',
        width: 2048,
        height: 1365,
        alt: 'Black and white photo of a leopard at the side of a road',
      },
    ],
  },
  {
    slug: 'gorilla-doctors',
    title: 'Gorilla Doctors',
    location: 'Democratic Republic of Congo',
    photos: [
      {
        publicId: 'thinkfarm/projects/gorilla-doctors/01',
        width: 2048,
        height: 1365,
        alt: 'A young gorilla resting among its family in deep shade',
      },
      {
        publicId: 'thinkfarm/projects/gorilla-doctors/02',
        width: 2048,
        height: 1365,
        alt: 'A gorilla lying on its side behind green leaves',
      },
      {
        publicId: 'thinkfarm/projects/gorilla-doctors/03',
        width: 2048,
        height: 1365,
        alt: 'Black and white portrait of a young gorilla',
      },
      {
        publicId: 'thinkfarm/projects/gorilla-doctors/04',
        width: 2048,
        height: 1365,
        alt: 'A Gorilla Doctors field worker in a mask holding up a sample tube',
      },
      {
        publicId: 'thinkfarm/projects/gorilla-doctors/05',
        width: 2048,
        height: 1365,
        alt: 'Armed men in uniform riding in the back of a pickup truck',
      },
    ],
  },
  {
    slug: 'bhaktapur',
    title: 'Bhaktapur',
    location: 'Nepal',
    photos: [
      {
        publicId: 'thinkfarm/projects/bhaktapur/01',
        width: 2048,
        height: 1365,
        alt: 'An older woman in a red patterned top sitting against a red wall',
      },
      {
        publicId: 'thinkfarm/projects/bhaktapur/02',
        width: 2048,
        height: 1365,
        alt: 'A laughing child in a school uniform',
      },
      {
        publicId: 'thinkfarm/projects/bhaktapur/03',
        width: 2048,
        height: 1365,
        alt: 'A girl wearing an ornate gold headdress and collar',
      },
      {
        publicId: 'thinkfarm/projects/bhaktapur/04',
        width: 2048,
        height: 1365,
        alt: 'An older man in a patterned cap reflected in a mirror beside hanging bells',
      },
      {
        publicId: 'thinkfarm/projects/bhaktapur/05',
        width: 2048,
        height: 1365,
        alt: 'A smiling man with flowers tucked behind his ear',
      },
      {
        publicId: 'thinkfarm/projects/bhaktapur/06',
        width: 2048,
        height: 1365,
        alt: 'Close portrait of a smiling older woman',
      },
      {
        publicId: 'thinkfarm/projects/bhaktapur/07',
        width: 2048,
        height: 1365,
        alt: 'A woman in a red cardigan sitting among market crates',
      },
    ],
  },
]
