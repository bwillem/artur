'use client'

import { useState, type ReactNode } from 'react'

export type VideoSource = {
  provider: 'youtube' | 'vimeo'
  id: string
  /** Set to false when the owner blocks embedding; the poster then links out. */
  embeddable?: boolean
}

const providers = {
  youtube: {
    name: 'YouTube',
    page: (id: string) => `https://www.youtube.com/watch?v=${id}`,
    player: (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
  },
  vimeo: {
    name: 'Vimeo',
    page: (id: string) => `https://vimeo.com/${id}`,
    player: (id: string) => `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`,
  },
}

type Props = {
  video: VideoSource
  title: string
  /** Poster image that fills the frame. */
  children: ReactNode
}

/** Shows a poster and only loads the third-party player when asked to play. */
export default function Video({ video, title, children }: Props) {
  const [playing, setPlaying] = useState(false)
  const { name, page, player } = providers[video.provider]
  const frame = 'group relative block aspect-video w-full overflow-hidden rounded-sm bg-black'

  if (playing) {
    return (
      <div className={frame}>
        <iframe
          src={player(video.id)}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      </div>
    )
  }

  const overlay = (label: string) => (
    <>
      {children}
      <span className="absolute inset-0 flex items-center justify-center bg-black/55 transition-colors group-hover:bg-black/70">
        <span className="border border-white px-6 py-3 font-heading font-light uppercase tracking-label text-white">
          {label}
        </span>
      </span>
    </>
  )

  if (video.embeddable === false) {
    return (
      <a href={page(video.id)} aria-label={`Watch ${title} on ${name}`} className={frame}>
        {overlay(`Watch on ${name}`)}
      </a>
    )
  }

  return (
    <button type="button" aria-label={`Play ${title}`} onClick={() => setPlaying(true)} className={frame}>
      {overlay('Play')}
    </button>
  )
}
