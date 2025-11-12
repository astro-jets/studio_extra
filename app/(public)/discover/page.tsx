"use client";
import React from "react";

export default function DiscoverPage() {
    const items = new Array(20).fill(0).map((_, i) => ({
        id: i,
        title: `Discover Playlist ${i + 1}`,
        cover: `https://picsum.photos/seed/discover-${i}/400/400`,
        description: `A unique vibe mix of ${10 + i} songs`,
    }));

    return (
        <div className="min-h-screen px-6 py-8 bg-gradient-to-b from-white to-gray-100 dark:from-[#0b0b0b] dark:to-[#050505]">
            <h1 className="text-3xl font-bold mb-6">Discover</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {items.map((item) => (
                    <div key={item.id} className="rounded-lg bg-white dark:bg-[#0f0f0f] p-3 shadow hover:shadow-lg transition">
                        <div className="w-full h-44 rounded-md overflow-hidden mb-3">
                            <img src={item.cover} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-xs text-gray-500">{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
