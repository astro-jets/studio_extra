"use client";
import React from "react";

export default function NewReleasesPage() {
    const releases = new Array(15).fill(0).map((_, i) => ({
        id: i,
        title: `New Release ${i + 1}`,
        artist: `Artist ${i + 1}`,
        date: `2025-0${(i % 9) + 1}-0${(i % 28) + 1}`,
        cover: `https://picsum.photos/seed/new-${i}/500/500`,
    }));

    return (
        <div className="min-h-screen px-6 py-8 bg-gradient-to-b from-white to-gray-100 dark:from-[#0b0b0b] dark:to-[#050505]">
            <h1 className="text-3xl font-bold mb-6">New Releases</h1>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
                {releases.map((r) => (
                    <div key={r.id} className="rounded-lg bg-white dark:bg-[#101010] shadow hover:shadow-lg transition">
                        <div className="w-full h-44 overflow-hidden rounded-t-lg">
                            <img src={r.cover} alt={r.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-3">
                            <div className="font-semibold">{r.title}</div>
                            <div className="text-xs text-gray-500">{r.artist} • {r.date}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
