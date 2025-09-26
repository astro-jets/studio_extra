"use client"


import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BsPlus, BsSoundwave, BsTrash2, BsX, BsXCircle, BsXCircleFill } from "react-icons/bs";
import { Track } from "@/types/Track";
import { createTrack } from "@/services/tracks";
import Search from "../search/Form";
import { albumArt } from "@/types/albumArt";


const NewTrackForm = ({ albums, artists }: { albums: albumArt[], artists: any[] }) => {
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [showAlbumArts, setShowAlbumArts] = useState(false);
    const [showArtists, setShowArtists] = useState(false);
    const [audioFile, setAudioFile] = useState<File>();

    // Image file selection
    const [imageFile, setImageFile] = useState('');
    const [searchAlbumArtQuery, setsearchAlbumArtQuery] = useState('');
    const [filteredArts, setFilteredArts] = useState(albums);

    // Artist selection
    const [selectedartist, setSelectedartist] = useState('');
    const [searchArtistQuery, setsearchArtistQuery] = useState('');
    const [filteredArtist, setFilteredArtist] = useState(artists);

    const handleSearchChange = (e: any) => {
        const query = e.target.value;
        setsearchAlbumArtQuery(query);

        const filtered = albums.filter(art =>
            art.name.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredArts(filtered);
    };

    const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // Prevent the default form submission behavior
        setSuccessMessage("");
        setErrorMessage("");
        const formData = new FormData(e.currentTarget);
        setLoading(true);

        formData.append("artist", selectedartist as string)
        formData.append("audioFile", audioFile as File)
        formData.append("albumArtUrl", imageFile as string)

        console.log("FD => ", formData.values)
        const res = await fetch(`http://localhost:3000/api/tracks/new`, {
            method: "POST",
            body: formData,
        });
        console.log("Res => ", await res.json())
        setLoading(false)

        // try {
        //     // Send POST request to the API
        //     const response = await createTrack(trackData);

        //     if (response.status) {
        //         setSuccessMessage(response.message || "Track created successfully!");
        //         e.currentTarget.reset(); // Reset the form after submission
        //         return;
        //     } else {
        //         setErrorMessage(response.message || "Failed to create track.");
        //     }
        // } catch (error: unknown) {
        //     console.log(error)
        //     setErrorMessage(
        //         "An error occurred while creating the track."
        //     );
        // } finally {
        //     setLoading(false);
        // }
    };

    return (
        <>
            {!showForm &&
                <button
                    className="cursor-pointer text-white bg-red-500 rounded-2xl px-4 py-2"
                    onClick={() => { setShowForm(true) }}
                >New Track +</button>
            }

            {showForm &&
                <div className={`absolute z-200 mx-auto w-[98%] rounded-2xl border border-stroke bg-white dark:bg-[#222] shadow-default dark:border-strokedark dark:bg-boxdark ${showForm ? 'block' : 'hidden'}`}>
                    <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark flex justify-between items-center">
                        <h3 className="font-medium text-black dark:text-white">
                            Add a new song
                        </h3>
                        <div className="bg-primary w-9 h-9 p-3 rounded-full flex items-center justify-center cursor-pointer" onClick={() => { setShowForm(false) }}>
                            <BsX size={30} color="white" />
                        </div>
                    </div>
                    <form onSubmit={handleCreate}>
                        <div className="p-6.5">
                            <div className="space-y-6 w-full flex flex-col justify-between mb-4">

                                <div className="flex justify-between w-full">
                                    {/* Title */}
                                    <div className="w-[45%]">
                                        <label htmlFor="title" className="block text-sm font-medium text-black dark:text-white">
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            id="title"
                                            name="title"
                                            placeholder="Enter the track title"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-black dark:text-white focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    {/* Artist */}
                                    <div className="w-[45%]">
                                        <div>
                                            <label htmlFor="artist" className="block mb-2 text-sm text-black dark:text-white font-medium">Artist</label>
                                            <button
                                                className="w-full px-4 py-2 border rounded-md text-black dark:text-white focus:ring-2 focus:ring-blue-500"
                                                onClick={() => { setShowArtists(true) }}
                                            >{selectedartist ?
                                                <span className="flex items-center justify-between space-x-6">
                                                    {selectedartist}
                                                    <BsXCircle
                                                        size={20}
                                                        className='fill-black dark:fill-white'
                                                    />
                                                </span> :
                                                "Select Artist"
                                                }
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-between w-full">
                                    {/* Featuring */}
                                    <div className="w-[45%]">
                                        <label htmlFor="featuring" className="block text-sm font-medium text-black dark:text-white">
                                            Featuring Artists
                                        </label>
                                        <input
                                            type="text"
                                            id="featuring"
                                            name="featuring"
                                            placeholder="Enter featuring artists (comma-separated)"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-black dark:text-white focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    {/* Categories */}
                                    <div className='w-[45%]'>
                                        <label htmlFor="categories" className="block text-sm font-medium text-black dark:text-white">
                                            Categories
                                        </label>
                                        <input
                                            type="text"
                                            id="categories"
                                            name="categories"
                                            placeholder="Enter categories (comma-separated)"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-black dark:text-white focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-between w-full">
                                    {/* Video URL */}
                                    <div className="w-[45%]">
                                        <label htmlFor="videoURL" className="block text-sm font-medium text-black dark:text-white">
                                            Video URL (optional)
                                        </label>
                                        <input
                                            type="url"
                                            id="videoURL"
                                            name="videoURL"
                                            placeholder="Paste the video file URL (if available)"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-black dark:text-white focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    {/* Album ID */}
                                    <div className="w-[45%]">
                                        <label htmlFor="albumID" className="block text-sm font-medium text-black dark:text-white">
                                            Album ID
                                        </label>
                                        <input
                                            type="text"
                                            id="albumID"
                                            name="albumID"
                                            placeholder="Enter the album ID"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-black dark:text-white focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-between w-full">
                                    {/* Audio URL */}
                                    <div className="flex flex-col space-y-4  w-[45%]">
                                        <label htmlFor="albumID" className="block w-full text-sm font-medium text-black dark:text-white">
                                            Audio File (mp3 only)
                                        </label>
                                        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-60 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-800  hover:bg-gray-100">
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                <BsSoundwave className="w-8 h-8 mb-4 text-black-500 dark:text-black-400" color="black" size={40} />
                                                <p className="mb-2 text-sm text-black-500 dark:text-black-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                                <p className="text-xs text-black-500 dark:text-black-400"> MP3 (MAX 10MB)</p>
                                            </div>
                                            <input id="dropzone-file" type="file" className="hidden"
                                                onChange={(e) => { setAudioFile(e.target.files?.[0]) }}
                                            />
                                        </label>
                                    </div>


                                    <div className="w-[45%]">
                                        {
                                            imageFile ?
                                                <div className="flex relative flex-col ml-auto max-h-65 rounded-2xl overflow-hidden  w-full">
                                                    <div
                                                        className="absolute flex items-center justify-center p-2 right-5 top-5 w-10 h-10 cursor-pointer rounded-2xl bg-white/30 dark:bg-black/30  hover:bg-red-500"
                                                        onClick={() => { setImageFile('') }}
                                                    >
                                                        <BsTrash2 color="#fff" size={20} />
                                                    </div>
                                                    <img className="" src={`/uploads/albumart/${imageFile}`} alt="" />
                                                </div>
                                                :
                                                <div className="flex flex-col w-full">
                                                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                                                        Select album art
                                                    </label>
                                                    <div onClick={() => { setShowAlbumArts(true) }}
                                                        className="flex flex-col items-center justify-center w-full h-60 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-800  hover:bg-gray-100">
                                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                            <svg className="w-8 h-8 mb-4 text-black-500 dark:text-black-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                                                <path stroke="currentColor" stroke-linecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                                                            </svg>
                                                            <p className="mb-2 text-sm text-black-500 dark:text-black-400"><span className="font-semibold">Click to select</span></p>
                                                        </div>
                                                    </div>
                                                </div>
                                        }
                                    </div>
                                </div>

                                <div className="flex justify-between w-full">
                                    {/* Audio URL */}
                                    <div className="flex flex-col space-y-4  w-full">
                                        <label htmlFor="albumID" className="block w-full text-sm font-medium text-black dark:text-white">
                                            Lyrics (LRC format only)
                                        </label>
                                        <textarea name="lyrics" rows={10} id="lyrics" className="w-full mt-2 px-4 py-2 border rounded-md text-black dark:text-white focus:ring-2 focus:ring-blue-500"></textarea>
                                    </div>
                                </div>

                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex mb-12 w-full justify-center rounded bg-red-500 p-3 font-medium text-black hover:bg-opacity-90">
                                Register
                            </button>
                        </div>
                    </form >
                </div >
            }

            {
                showAlbumArts &&
                <div className="absolute z-200 top-0 mx-auto w-full rounded-2xl h-screen  bg-white dark:bg-[#000]/90 ">
                    <BsXCircleFill size={30} className="z-300 cursor-pointer absolute right-8 top-4 fill-black dark:fill-white"
                        onClick={() => { setShowAlbumArts(false) }} />
                    <div className="w-full h-full backdrop-blur-lg flex items-center flex-col space-y-6 p-4">
                        <div className="text-lg font-thin">Select an Album art</div>
                        <div className="w-3/4 md:w-1/2">
                            <label htmlFor="title" className=" block text-sm font-medium text-black dark:text-white">
                                Search
                            </label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                placeholder="Enter the track title"
                                className="w-full mt-2 px-4 py-2 border border-red-700 rounded-md text-black dark:text-white focus:ring-2 focus:ring-blue-500"
                                value={searchAlbumArtQuery}
                                onChange={handleSearchChange}
                            />
                        </div>
                        <div className="grid gap-4 grid-cols-2 md:grid-cols-6">
                            {
                                filteredArts.map((art, index) => (
                                    <div
                                        onClick={() => { setImageFile(art.path); setShowAlbumArts(!showAlbumArts); setShowForm(true) }}
                                        key={index}
                                        className="flex cursor-pointer flex-col h-full overflow-hidden rounded-2xl shadow-1 shadow-gray-400"
                                    >
                                        <img className="object-cover w-35 rounded-2xl" src={`/uploads/albumart/${art.path}`} alt={art.name} />
                                        <p className="text-sm text-center p-2">{art.name}</p>
                                    </div>
                                ))
                            }
                        </div >
                    </div >
                </div >
            }

            {
                showArtists &&
                <div className="absolute z-200 top-0 mx-auto w-full rounded-2xl h-screen  bg-white dark:bg-[#000]/90 ">
                    <BsXCircleFill size={30} className="z-300 cursor-pointer absolute right-8 top-4 fill-black dark:fill-white"
                        onClick={() => { setShowArtists(false) }} />
                    <div className="w-full h-full backdrop-blur-lg flex items-center flex-col space-y-6 p-4">
                        <div className="text-lg font-thin">Select an Artist</div>
                        <div className="w-3/4 md:w-1/2">
                            <label htmlFor="title" className="block text-sm font-medium text-black dark:text-white">
                                Search
                            </label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                placeholder="Enter the track title"
                                className="w-full mt-2 px-4 py-2 border rounded-md text-black dark:text-white focus:ring-2 focus:ring-blue-500"
                                value={searchArtistQuery}
                                onChange={handleSearchChange}
                            />
                        </div>
                        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
                            {
                                filteredArtist.map((art, index) => (
                                    <div
                                        onClick={() => {
                                            setSelectedartist(art.name);
                                            setShowArtists(false);
                                            setShowForm(true)
                                        }}
                                        key={index}
                                        className="flex cursor-pointer flex-col h-full overflow-hidden rounded-2xl shadow-1 shadow-gray-400"
                                    >
                                        <img className="object-cover w-35 rounded-2xl" src={`/uploads/artist/${art.path}`} alt={art.name} />
                                        <p className="text-sm text-center p-2">{art.name}</p>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            }
        </>
    );
}

export default NewTrackForm;