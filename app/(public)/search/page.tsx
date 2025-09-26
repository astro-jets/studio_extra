'use client';

import { useState } from 'react';
import { searchTrack } from '@/services/search';
import { useAudioStore } from '@/stores/MusicStore';
import { Track } from '@/types/Track';

const SearchTrack = () => {
    const { audio, setAudio, playing, setQueue, setPlaying } = useAudioStore()
    const [query, setQuery] = useState('');
    const [tracks, setTracks] = useState<Track[]>([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        setLoading(true);
        try {
            const results = await searchTrack(query);
            setTracks(results);
        } catch (error) {
            console.error('Search error:', error);
        } finally {
            setLoading(false);
            console.log("Tracks => ", tracks)
        }
    };

    return (
        <div className="overflow-hidden flex flex-col items-center p-4 w-full min-h-screen space-y-4">
            <div className="flex gap-2">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for a track..."
                    className="border border-gray-400 px-3 py-1 rounded w-full"
                />
                <button onClick={handleSearch} className="bg-blue-600 text-white px-4 py-1 rounded">
                    Search
                </button>
            </div>

            {loading && <p>Loading...</p>}

            {
                tracks?.length ?
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                        {
                            tracks.map((track, index) => (
                                <div
                                    key={index}
                                    className={`w-full flex items-center rounded-lg lg:hover:bg-[#ff2424b6] duration-[900000] bg-white/30 dark:bg-[#111111b4]`}
                                    onClick={() => {

                                        if (track.videoURL == audio.videoURL) {
                                            setPlaying(!playing);
                                        } else {
                                            setAudio(track);
                                            setQueue(tracks);
                                            setPlaying(true)
                                        }
                                    }}
                                >
                                    {/* Album Art */}
                                    <div className="w-16 h-14 rounded-lg overflow-hidden flex-shrink-0">
                                        <img
                                            src={track.albumArtUrl as string}
                                            alt="Album Art"
                                            className="object-cover w-full h-full"
                                        />
                                    </div>

                                    {/* Song Info */}
                                    <div className="ml-4 flex-1">
                                        <h3 className="font-thin text-black dark:text-white">{track.title}</h3>
                                        <p className="text-gray-700 text-sm">{track.artist}</p>
                                    </div>

                                    {/* Play/Pause */}
                                    {/* <div className={`mx-3 ${audio.title == track.title ? 'inline' : 'hidden'}`}>
                                                {
                                                    playing ? <BsPause color='#fff' size={20} /> : <BsPlay color='#fff' size={20} />
                                                }
            
                                            </div> */}

                                    {/* Duration */}
                                    <p className="text-gray-400 text-sm">{track.duration}</p>
                                </div>
                            ))}
                    </div>
                    :
                    Array.from({ length: 4 }).map((_, index) => (
                        <div key={index}
                            className={`flex items-center w-full p-1 rounded-lg bg-slate-900`}>
                            {/* Album Art */}
                            <div className="w-16 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-slate-700 animate-pulse">
                            </div>

                            {/* Song Info */}
                            <div className="ml-4 flex-1 space-y-3">
                                <h3 className="font-thin bg-slate-700 h-3 animate-pulse"></h3>
                                <p className="bg-slate-700 animate-pulse h-3"></p>
                            </div>
                        </div>
                    ))
            }

        </div>
    );
};

export default SearchTrack;
