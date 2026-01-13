'use client'
import { CldVideoPlayer } from "next-cloudinary"
// import 'next-cloudinary/dist/cld-video-player.css';

export default function Video({ src }) {
    return (
        <CldVideoPlayer
            width='1312px'
            height='auto'
            src={src}
        />
    )
}
