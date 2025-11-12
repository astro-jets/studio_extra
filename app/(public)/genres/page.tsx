"use client";
import React from "react";

export default function GenresPage() {
    const genres = [
        "Hip-Hop", "Afrobeat", "R&B", "Pop", "Jazz", "Electronic", "Rock", "Reggae", "House", "Gospel",
    ];

    return (
        <div className="min-h-screen px-6 py-8 bg-gradient-to-b from-white to-gray-100 dark:from-[#0b0b0b] dark:to-[#050505]">
            <h1 className="text-3xl font-bold mb-6">Genres & Moods</h1>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
                {genres.map((g, i) => (
                    <div key={i} className="rounded-lg p-10 text-center font-bold text-lg bg-gradient-to-br from-red-400 via-pink-500 to-purple-500 text-white shadow hover:scale-105 transition">
                        {g}
                    </div>
                ))}
            </div>
        </div>
    );
}
