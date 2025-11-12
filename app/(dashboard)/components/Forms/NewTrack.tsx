"use client";
import { useState } from "react";

export default function CreateTrackForm() {
    const [form, setForm] = useState({
        title: "",
        duration: "",
        artistId: "",
        albumId: "",
        coverUrl: "",
        audioUrl: "",
        releaseDate: "",
        year: "",
        genres: "",
        lyrics: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const body = {
            title: form.title,
            duration: Number(form.duration),
            artistId: form.artistId,
            albumId: form.albumId || undefined,
            coverUrl: form.coverUrl,
            audioUrl: form.audioUrl,
            releaseDate: form.releaseDate ? new Date(form.releaseDate) : new Date(),
            metadata: {
                year: Number(form.year),
                genres: form.genres.split(",").map((g) => g.trim()),
                lyrics: form.lyrics,
            },
            stats: { plays: 0, likes: 0 },
        };

        const res = await fetch("http://localhost:4000/api/tracks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });

        if (res.ok) {
            alert("Track created successfully!");
            setForm({
                title: "",
                duration: "",
                artistId: "",
                albumId: "",
                coverUrl: "",
                audioUrl: "",
                releaseDate: "",
                year: "",
                genres: "",
                lyrics: "",
            });
        } else {
            alert("Error creating track");
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-xl shadow">
            <h1 className="text-2xl font-bold mb-4">Create New Track</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    name="title"
                    placeholder="Track Title"
                    value={form.title}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />
                <input
                    name="duration"
                    type="number"
                    placeholder="Duration (seconds)"
                    value={form.duration}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />
                <input
                    name="artistId"
                    placeholder="Artist ID"
                    value={form.artistId}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />
                <input
                    name="albumId"
                    placeholder="Album ID (optional)"
                    value={form.albumId}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                />
                <input
                    name="coverUrl"
                    placeholder="Cover URL"
                    value={form.coverUrl}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                />
                <input
                    name="audioUrl"
                    placeholder="Audio URL"
                    value={form.audioUrl}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />
                <input
                    name="releaseDate"
                    type="date"
                    value={form.releaseDate}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                />
                <input
                    name="year"
                    type="number"
                    placeholder="Release Year"
                    value={form.year}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                />
                <input
                    name="genres"
                    placeholder="Genres (comma separated)"
                    value={form.genres}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                />
                <textarea
                    name="lyrics"
                    placeholder="Lyrics"
                    value={form.lyrics}
                    onChange={handleChange}
                    className="w-full p-2 border rounded h-24"
                />

                <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                    Create Track
                </button>
            </form>
        </div>
    );
}
