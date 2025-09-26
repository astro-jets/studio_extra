"use client"

import React, { useCallback, useContext, useEffect, useState } from 'react'
import { EmblaOptionsType } from 'embla-carousel'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { useAudioStore } from '@/stores/MusicStore'
import { fetchTracks } from '@/services/tracks'
type PropType = {
  slides: number[]
  options?: EmblaOptionsType
}

const EmblaCarousel: React.FC<PropType> = (props) => {
  const { options } = props
  const [emblaRef] = useEmblaCarousel(options, [Autoplay()])

  const { audio, playing, setAudio, setQueue, setPlaying } = useAudioStore();
  const [tracks, setTracks] = useState<any[]>([])
  useEffect(() => {
    const fetchAllTracks = async () => {
      try {
        const res = await fetchTracks();
        setTracks(res);
      }
      catch { }
    }
    fetchAllTracks();
  }, [])

  return (
    <section className="embla w-full">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container space-x-5 w-full pl-8">
          {
            tracks.length ?
              tracks.map((track, index) => (
                <Image loading='lazy' height={560} width={560} key={index}
                  className={`w-25 h-25  md:w-45 md:h-45  cursor-pointer rounded-full ${audio.title == track.title && playing ? 'animate-rotating' : ''}`}
                  onClick={() => {

                    if (audio.title == track.title) {
                      setPlaying(!playing);
                    } else {
                      setAudio(track);
                      setQueue(tracks);
                      setPlaying(true)
                    }
                  }}
                  src={`/uploads/albumart/${track.albumArtUrl}`} alt="" />
              ))
              :
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="min-w-30 min-h-30  md:w-45 md:h-45 animate-pulse  bg-slate-900 rounded-full"></div>
              ))
          }
        </div>
      </div>

    </section>
  )
}

export default EmblaCarousel
