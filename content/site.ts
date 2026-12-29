export const site = {
  name: 'ThinkFarm Productions',
  description:
    'Film production, equipment rentals and nonprofit storytelling, based in Kelowna, British Columbia.',
  url: 'https://thinkfarmproductions.ca',
  email: 'ThinkFarmProductions@gmail.com',
  phone: { label: '+1 (250) 317-7876', href: 'tel:+12503177876' },
  location: 'Kelowna, British Columbia',
} as const

// Only list pages that exist. Services and Stories join in phase 6.
export const navigation = [
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Rentals', href: '/rentals' },
  { label: 'Non-profit', href: '/our-nonprofit-work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const

export const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/thinkfarm83/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@thinkfarmproductions' },
  { label: 'Vimeo', href: 'https://vimeo.com/user12644349' },
  { label: 'Facebook', href: 'https://www.facebook.com/Think-Farm-Productions-1475573839331279/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/argajda/' },
] as const
