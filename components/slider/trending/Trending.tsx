"use client"
import React from 'react'
import EmblaCarousel from './EmblaCarousel'
import { EmblaOptionsType } from 'embla-carousel'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { useAudioStore } from '@/stores/MusicStore'



const OPTIONS: EmblaOptionsType = { align: 'start', loop: true }
const SLIDE_COUNT = 4
const SLIDES = Array.from(Array(SLIDE_COUNT).keys())

function TrendingSlider({ tracks }: { tracks: any[] }) {
    const [emblaRef] = useEmblaCarousel(OPTIONS, [Autoplay()])
    const { audio, playing, setAudio, setQueue, setPlaying } = useAudioStore();
    return (
        <div className="w-full py-4">
            {/* <div className="embla w-full">
                <div className="embla__viewport" ref={emblaRef}>
                    <div className="embla__container space-x-5 w-full pl-8">
                        {
                            tracks.length ?
                                tracks.map((track, index) => (
                                    <>
                                        <Image loading='lazy' height={560} width={560} key={index}
                                            className={`mx-2 w-25 h-25  md:w-45 md:h-45  cursor-pointer rounded-full ${audio.title == track.title && playing ? 'animate-rotating' : ''}`}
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
                                        <p>{track}</p>
                                    </>
                                ))
                                :
                                Array.from({ length: 4 }).map((_, index) => (
                                    <div key={index} className="min-w-30 min-h-30  md:w-45 md:h-45 animate-pulse  bg-slate-900 rounded-full"></div>
                                ))
                        }
                    </div>
                </div>
            </div> */}
            <EmblaCarousel slides={SLIDES} options={OPTIONS} />
        </div>
    )
}

export default TrendingSlider;
