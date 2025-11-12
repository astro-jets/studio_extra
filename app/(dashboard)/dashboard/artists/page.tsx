"use client";
import { useState } from "react";

export default function CreateArtistPage() {
    const [form, setForm] = useState({
        name: "",
        bio: "",
        avatarUrl: "",
        genres: "",
    });
    // 088943851

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const body = {
            name: form.name,
            bio: form.bio,
            avatarUrl: form.avatarUrl,
            genres: form.genres.split(",").map((g) => g.trim()),
        };

        const res = await fetch("http://localhost:4000/api/artists", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });

        if (res.ok) {
            alert("Artist created successfully!");
            setForm({ name: "", bio: "", avatarUrl: "", genres: "" });
        } else {
            alert("Error creating artist");
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-xl shadow">
            <h1 className="text-2xl font-bold mb-4">Create New Artist</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1 font-medium">Artist Name</label>
                    <input
                        name="name"
                        placeholder="Artist Name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                        required
                    />
                </div>
                <div>
                    <label className="block mb-1 font-medium">Bio</label>
                    <textarea
                        name="bio"
                        placeholder="Artist bio..."
                        value={form.bio}
                        onChange={handleChange}
                        className="w-full p-2 border rounded h-24"
                    />
                </div>
                <div>
                    <label className="block mb-1 font-medium">Avatar URL</label>
                    <input
                        name="avatarUrl"
                        placeholder="Image URL"
                        value={form.avatarUrl}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                </div>
                <div>
                    <label className="block mb-1 font-medium">Genres</label>
                    <input
                        name="genres"
                        placeholder="Comma separated (e.g. Hip-hop, Jazz)"
                        value={form.genres}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                </div>

                <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    Create Artist
                </button>
            </form>
        </div>
    );
}
