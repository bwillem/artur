import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/container'
import HeroImage from '@/components/hero-image'

export const metadata: Metadata = {
  title: 'About',
  description: 'Artur Gajda is a camera operator and photographer, and the founder of ThinkFarm Productions.',
}

export default function About() {
  return (
    <Container className="pt-4">
      <HeroImage publicId="about-art" alt="Art Gajda filming while children run alongside him" />
      <div className="mx-auto max-w-[30em] space-y-4 pt-8">
        <h1 className="text-3xl font-bold">Introduction</h1>
        <p>
          Where do I begin!? My name is Artur Gajda….that’s right, there is no ‘h’ in my name,
          deal with it. But seriously, it’s a European thing. Good luck with pronunciation of the
          last name.
        </p>
        <p>
          I’ve been creating visual media in some form or another since my early teens, but
          photography and video production are not only my life and passion, but also my
          profession. I am a freelancing camera operating machine with a particular predilection
          in documenting socioeconomic and political issues, and more importantly their
          resolutions.
        </p>
        <p>
          I operate under my company ThinkFarm Productions.
        </p>
        <p>
          The purpose of my website is to share my work with the world while having an outlet to
          whine and bitch about the production industry….JK. I’m hoping this URL, in conjunction
          with a smattering of social media blasts, will be a valuable communication and
          networking tool between myself, other creators, gurus, aficionados, and of course,
          future clients.
        </p>
        <p>
          I pledge to continue growing my image galleries as well as to post riveting video
          projects and ever-interesting and/or useful blog posts well into the unforeseen future.
          I welcome comments, suggestions, requests, and commissions for work as you may see fit.
          I hope you enjoy the content I create, or, at the very least, that you are highly
          entertained by my endeavours in the world of video production and photography.
        </p>
        <p>
          Thank you for perusing my content. I’ll do my utmost to send out update blasts on
          social. Next stop: figure out Instagram!
        </p>
        <Link href="/contact" className="button">
          Contact me
        </Link>
      </div>
    </Container>
  )
}
