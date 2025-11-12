"use client";
import React from "react";

export default function ChartsPage() {
    const tracks = new Array(20).fill(0).map((_, i) => ({
        id: i,
        title: `Top Hit ${i + 1}`,
        artist: `Artist ${i + 1}`,
        duration: `${3 + (i % 2)}:${i % 2 === 0 ? "15" : "42"}`,
        cover: `https://picsum.photos/seed/chart-${i}/120/120`,
    }));

    return (
        <div className="min-h-screen px-6 py-8 bg-gradient-to-b from-white to-gray-100 dark:from-[#0b0b0b] dark:to-[#050505]">
            <h1 className="text-3xl font-bold mb-6">Charts</h1>
            <ul className="space-y-3">
                {tracks.map((t, i) => (
                    <li key={t.id} className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-[#101010] hover:bg-gray-100 dark:hover:bg-neutral-900">
                        <div className="w-12 h-12 rounded overflow-hidden flex-shrink-0">
                            <img src={t.cover} alt={t.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-sm font-semibold">{i + 1}. {t.title}</div>
                                    <div className="text-xs text-gray-500">{t.artist}</div>
                                </div>
                                <div className="text-xs text-gray-500">{t.duration}</div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
