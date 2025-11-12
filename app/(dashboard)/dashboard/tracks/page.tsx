"use client";
import { useState, useEffect } from "react";
import CreateTrackForm from "../../components/Forms/NewTrack";

interface Track {
    _id: string;
    title: string;
    artist: string;
    album?: string;
    genres: string[];
    plays: number;
}

export default function TracksPage() {
    const [tracks, setTracks] = useState<Track[]>([]);
    const [showTracksForm, setShowTracksForm] = useState(false);

    useEffect(() => {
        fetch("/api/tracks")
            .then((res) => res.json())
            .then(setTracks);
    }, []);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Manage Tracks</h1>
            <button className="px-4 py-2 bg-linear-0 bg-[#ff4400ee] text-white rounded mb-4"
                onClick={() => { setShowTracksForm(!showTracksForm) }}
            >
                + Add Track
            </button>
            {
                showTracksForm ?
                    <CreateTrackForm />
                    :
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b">
                                <th>Title</th>
                                <th>Artist</th>
                                <th>Album</th>
                                <th>Genres</th>
                                <th>Plays</th>
                                <th>Likes</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {tracks.map((track) => (
                                <tr key={track._id} className="border-b">
                                    <td>{track.title}</td>
                                    <td>{track.artist}</td>
                                    <td>{track.album || "-"}</td>
                                    <td>{track.genres.join(", ")}</td>
                                    <td>{track.plays}</td>
                                    <td>
                                        <button className="text-gray-500 mr-2">Edit</button>
                                        <button className="text-red-500">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
            }
        </div>
    );
}
