"use client";
import React from "react";

export default function AlbumsPage() {
    const albums = new Array(18).fill(0).map((_, i) => ({
        id: i,
        title: `Album ${i + 1}`,
        artist: `Artist ${i + 1}`,
        cover: `https://picsum.photos/seed/album-${i}/600/600`,
    }));

    return (
        <div className="min-h-screen px-6 py-8 bg-gradient-to-b from-white to-gray-100 dark:from-[#0b0b0b] dark:to-[#050505]">
            <h1 className="text-3xl font-bold mb-6">Albums</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                {albums.map((al) => (
                    <div key={al.id} className="rounded-lg bg-white dark:bg-[#101010] shadow hover:shadow-lg transition">
                        <div className="w-full h-44 overflow-hidden rounded-t-lg">
                            <img src={al.cover} alt={al.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-3">
                            <div className="font-semibold">{al.title}</div>
                            <div className="text-xs text-gray-500">{al.artist}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
