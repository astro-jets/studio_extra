"use client"



import React, { useState } from 'react'
import { useRouter } from "next/navigation";
import { useAudioStore } from '@/app/stores/MusicStore'
import { BsX, BsPlus, BsArrowDown, BsArrowUp, BsPause, BsPlay, BsSlashCircle, BsTrash } from 'react-icons/bs'

import { Track } from "@/types/Track";


const NewPlaylistForm = ({ tracks }: { tracks: Track[] }) => {
    const { audio, setAudio, playing, setQueue, setPlaying } = useAudioStore()
    const [playlist, setPlaylist] = useState<Track[]>([]);
    const [title, settitle] = useState('');
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(true);
    const [searchTrackQuery, setsearchTrackQuery] = useState('');
    const [filteredTracks, setFilteredTrack] = useState(tracks);
    const [file, setFile] = useState<File>();

    const handleSearchChange = (e: any) => {
        const query = e.target.value;
        setsearchTrackQuery(query);

        const filtered = tracks.filter(track =>
            track.title.toLowerCase().includes(query.toLowerCase()) ||
            track.artist.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredTrack(filtered);
    };

    const handleSubmit = async () => {

        if (!file || !playlist || !title) { return }
        console.log("Req => ", {
            title, playlist, file
        })
        const data = new FormData();
        data.append('title', title)
        data.append('file', file as File)
        data.append('playlist', JSON.stringify(playlist))
        setLoading(true)
        const res = await fetch(`http://localhost:3000/api/playlist/new`, {
            method: "POST",
            body: data,
        });
        console.log("Res => ", res)
        const result = await res.json();
        console.log("Result => ", result)
        if (result.status) {
            alert(res.status)
            setLoading(false)
        } else {
            alert(res.status)
            setLoading(false)
        }
    }

    return (
        <>
            {!showForm &&
                <div
                    className="flex space-x-4 w-full p-2 item-center justify-center hover:cursor-pointer"
                    onClick={() => { setShowForm(!showForm) }}
                >
                    <span className="w-8 h-8 bg-stroke rounded-full p-2 flex items-center justify-center">
                        <BsPlus color="white" size={30} />
                    </span>
                    <p className="text-xl text-black dark:text-black">
                        {showForm ? 'cancel entry' : 'add a new asset'}
                    </p>
                </div>
            }
            {showForm &&
                <div className="rounded-2xl border border-stroke bg-white dark:bg-[#222] shadow-default dark:border-strokedark dark:bg-boxdark">
                    <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark flex justify-between items-center">
                        <h3 className="font-medium text-black dark:text-white">
                            Add a new playlist
                        </h3>
                        <div className="bg-primary w-9 h-9 p-3 rounded-full flex items-center justify-center cursor-pointer" onClick={() => { setShowForm(false) }}>
                            <BsX size={30} color="white" />
                        </div>
                    </div>
                    <form >
                        <div className="p-6.5 flex flex-col">
                            <div className="w-full flex ">
                                <div className="w-[40%] flex flex-col items-center space-y-4 justify-between p-4">
                                    <div className="flex justify-between w-full">
                                        {/* Playlist Thumbnail */}

                                        <div className="flex flex-col  w-full">
                                            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                                                Select playlist thumbnail
                                            </label>

                                            <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-60 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50  hover:bg-gray-100 dark:bg-[#333]">
                                                {
                                                    file ? <p className="text-white text-xl">{file.name}</p> :
                                                        <>
                                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                                <svg className="w-8 h-8 mb-4 text-black dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                                                    <path stroke="currentColor" stroke-linecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                                                                </svg>
                                                                <p className="mb-2 text-sm text-black dark:text-white"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                                                <p className="text-xs text-black dark:text-white"> PNG or JPG (MAX. 800x400px)</p>
                                                            </div>
                                                            <input id="dropzone-file" type="file" className="hidden" onChange={(e) => { setFile(e.target.files?.[0]) }} />
                                                        </>
                                                }
                                            </label>
                                        </div>
                                    </div>

                                    {/* Playlist Display */}
                                    <div className="px-4 w-full h-full space-y-4 ease-in-out duration-500">
                                        <div className="flex w-full items-center space-x-2">
                                            {/* Playlist title */}
                                            <h2 className="text-xl text-center font-thin tracking-tight  text-black dark:text-white">{title}</h2>
                                            <p className='text-center tracking-tight  text-red-500'>{playlist.length} songs</p>
                                        </div>
                                        <div className="space-y-4">
                                            {
                                                playlist?.length ?
                                                    playlist.map((track, index) => (
                                                        <div
                                                            key={index}
                                                            className={`flex items-center  p-1 rounded-lg lg:hover:bg-[#ff2424b6] duration-[900000]
                                                                    ${audio._id == track._id ? 'bg-[#b80000ee]' : 'bg-white/30 dark:bg-[#111111b4]'}
                                                                    ${audio._id == track._id && playing ? 'playing' : ''}
                                                                    `}
                                                        >
                                                            {/* Album Art */}
                                                            <div className="w-16 h-14 rounded-lg overflow-hidden flex-shrink-0">
                                                                <img
                                                                    src={`/uploads/albumart/${track.albumArtUrl}`}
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
                                                            <div className={`mx-3 flex space-x-4`}>
                                                                {
                                                                    playing && track._id === audio._id ?
                                                                        <BsPause color='#fff' size={20} onClick={() => { setPlaying(false) }} />
                                                                        : <BsPlay onClick={() => {

                                                                            if (audio._id == track._id) {
                                                                                setPlaying(false);
                                                                            } else {
                                                                                setAudio(track);
                                                                                setQueue(tracks);
                                                                                setPlaying(true)
                                                                            }
                                                                        }} color='#fff' size={20} />
                                                                }
                                                                <BsArrowUp color='white' size={20} />
                                                                <BsArrowDown color='white' size={20} />
                                                                <BsTrash color='white' size={20} onClick={() => {
                                                                    if (track._id === audio._id) { setPlaying(false) }
                                                                    setPlaylist(
                                                                        playlist.filter((filteredtrack) => {
                                                                            if (track._id != filteredtrack._id) {
                                                                                return filteredtrack;
                                                                            }
                                                                        })
                                                                    )
                                                                }} />
                                                            </div>
                                                        </div>
                                                    ))
                                                    :
                                                    <div className="flex flex-col items-center justify-center space-y-4">
                                                        <h1 className="text-3xl text-white">No tracks yet...</h1>
                                                        <BsSlashCircle size={300} className={'fill-white/30'} />
                                                    </div>
                                            }
                                        </div>
                                    </div>
                                    {/* Playlist Display */}

                                    <button type="button"
                                        className="flex w-11/12 justify-center rounded bg-red-500  p-3 font-medium text-white hover:bg-opacity-90"
                                        onClick={handleSubmit}>
                                        Save
                                    </button>
                                </div>
                                <div className="w-[60%] flex flex-col">
                                    <div className="w-full h-full   flex-col flex space-y-6 p-4 shadow-default dark:border-strokedark dark:bg-boxdark">
                                        <div className="w-full">
                                            <label htmlFor="track" className="block text-sm font-medium dark:text-white text-gray-700">
                                                Playlist Name
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                placeholder="Enter the playlist name"
                                                className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 outline-none"
                                                onChange={(e) => {
                                                    settitle(e.target.value)
                                                }}
                                                value={title}
                                            />
                                        </div>
                                        <div className="w-full">
                                            <label htmlFor="track" className="block text-sm font-medium dark:text-white text-gray-700">
                                                Genres
                                            </label>
                                            <div className="flex w-full space-x-4 py-2">
                                                <div className="rounded-2xl px-2 py-1 text-white text-sm border border-white bg-[#333]">Hip Hop</div>
                                                <div className="rounded-2xl px-2 py-1 text-white text-sm border border-white bg-[#333]">R&B</div>
                                                <div className="rounded-2xl px-2 py-1 text-white text-sm border border-white bg-[#333]">Afro</div>
                                                <div className="rounded-2xl px-2 py-1 text-white text-sm border border-white bg-[#333]">Dancehall</div>
                                            </div>
                                        </div>
                                        <div className="w-full">
                                            <label htmlFor="track" className="block text-sm font-medium dark:text-white text-gray-700">
                                                Status
                                            </label>
                                            <div className="flex w-full space-x-4 py-2">
                                                <div className="rounded-2xl px-2 py-1 text-white text-sm border border-white bg-[#333]">Publised</div>
                                                <div className="rounded-2xl px-2 py-1 text-white text-sm border border-white bg-[#333]">UnPublished</div>
                                            </div>
                                        </div>
                                        <div className="w-full">
                                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-white">
                                                Search
                                            </label>
                                            <input
                                                type="text"
                                                id="title"
                                                name="title"
                                                placeholder="Enter the track title"
                                                className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 focus:ring-2 focus:ring-blue-500"
                                                value={searchTrackQuery}
                                                onChange={handleSearchChange}
                                            />
                                        </div>
                                        <div className="grid gap-4 grid-cols-2 md:grid-cols-5">
                                            {
                                                filteredTracks.map((track, index) => (
                                                    <div
                                                        onClick={() => { setPlaylist([...playlist, track]) }}
                                                        key={index}
                                                        className="flex cursor-pointer flex-col h-full overflow-hidden rounded-2xl shadow-1 shadow-gray-400"
                                                    >
                                                        <img className="object-cover rounded-2xl w-40 h-40" src={`/uploads/albumart/${track.albumArtUrl}`} alt={track.title} />
                                                        <p className="text-center text-sm dark:text-white">{track.title}</p>
                                                        <p className="text-sm text-center dark:text-white">{track.artist}</p>
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>


                        </div>
                    </form>
                </div>
            }
        </>
    );
}

export default NewPlaylistForm;