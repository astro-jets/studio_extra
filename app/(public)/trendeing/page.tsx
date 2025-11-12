"use client";
import React from "react";

export default function TrendingPage() {
    const trending = new Array(20).fill(0).map((_, i) => ({
        id: i,
        title: `Trending Track ${i + 1}`,
        artist: `Artist ${i + 1}`,
        cover: `https://picsum.photos/seed/trending-${i}/500/500`,
    }));

    return (
        <div className="min-h-screen px-6 py-8 bg-gradient-to-b from-white to-gray-100 dark:from-[#0b0b0b] dark:to-[#050505]">
            <h1 className="text-3xl font-bold mb-6">Trending Now</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {trending.map((t) => (
                    <div key={t.id} className="rounded-lg bg-white dark:bg-[#101010] p-3 shadow hover:shadow-lg transition">
                        <div className="w-full h-44 rounded-md overflow-hidden mb-3">
                            <img src={t.cover} alt={t.title} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="font-semibold">{t.title}</h3>
                        <p className="text-xs text-gray-500">{t.artist}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
