"use client";
import React from "react";

export default function RecommendedPage() {
    const playlists = new Array(15).fill(0).map((_, i) => ({
        id: i,
        title: `Recommended Mix ${i + 1}`,
        cover: `https://picsum.photos/seed/recommended-${i}/500/500`,
    }));

    return (
        <div className="min-h-screen px-6 py-8 bg-gradient-to-b from-white to-gray-100 dark:from-[#0b0b0b] dark:to-[#050505]">
            <h1 className="text-3xl font-bold mb-6">Recommended For You</h1>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
                {playlists.map((p) => (
                    <div key={p.id} className="rounded-lg bg-white dark:bg-[#101010] shadow hover:shadow-lg transition">
                        <div className="w-full h-44 rounded-t-lg overflow-hidden">
                            <img src={p.cover} alt={p.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-3 font-semibold">{p.title}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
