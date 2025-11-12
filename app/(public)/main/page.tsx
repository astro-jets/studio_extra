"use client"
/*
Studio X — Spotify-style Page (single-file React component)
Place this file in your Next.js app (e.g. app/studiox/page.tsx or components/StudioX.tsx)
Requirements:
 - TypeScript + Next.js
 - Tailwind CSS
 - react-icons (install with: npm i react-icons)

What this file contains:
 - Sidebar with navigation (Discover, Charts, Albums, Artists, Playlists)
 - Top bar with search and user avatar
 - Discover section with horizontal scrollable cards
 - Charts section with ranked list and mini-cover
 - Albums grid
 - Extra sections: New Releases, Made for You, Popular Artists, Podcasts
 - Sticky player bar at bottom with basic play/pause controls
 - Dummy data (replace with your API calls)
*/

import React, { JSX, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { FaPlay, FaPause, FaStepBackward, FaStepForward } from "react-icons/fa";
import { BsMusicNoteList, BsHeadphones } from "react-icons/bs";

type Track = {
    id: string;
    title: string;
    artist: string;
    duration: string;
    cover: string;
};

const dummyDiscover = new Array(8).fill(0).map((_, i) => ({
    id: `d-${i}`,
    title: `Studio X Mix ${i + 1}`,
    description: `Mood: Chill • ${10 + i} tracks`,
    cover: `https://picsum.photos/seed/discover-${i}/400/400`,
}));

const dummyCharts: Track[] = new Array(8).fill(0).map((_, i) => ({
    id: `c-${i}`,
    title: `Chart Song ${i + 1}`,
    artist: `Artist ${i + 1}`,
    duration: `${3 + (i % 2)}:${i % 2 === 0 ? "03" : "27"}`,
    cover: `https://picsum.photos/seed/chart-${i}/120/120`,
}));

const dummyAlbums = new Array(10).fill(0).map((_, i) => ({
    id: `a-${i}`,
    title: `Album ${i + 1}`,
    artist: `Artist ${i + 1}`,
    cover: `https://picsum.photos/seed/album-${i}/600/600`,
}));

const dummyArtists = new Array(6).fill(0).map((_, i) => ({
    id: `ar-${i}`,
    name: `Artist ${i + 1}`,
    cover: `https://picsum.photos/seed/artist-${i}/300/300`,
}));

const dummyPodcasts = new Array(6).fill(0).map((_, i) => ({
    id: `p-${i}`,
    title: `Podcast Show ${i + 1}`,
    cover: `https://picsum.photos/seed/podcast-${i}/400/400`,
}));

export default function StudioXSpotifyLike(): JSX.Element {
    const [playing, setPlaying] = useState(false);
    const [current, setCurrent] = useState<Track | null>(dummyCharts[0]);

    function togglePlay() {
        setPlaying((p) => !p);
    }

    function playNext() {
        const idx = dummyCharts.findIndex((t) => t.id === current?.id);
        const next = dummyCharts[(idx + 1) % dummyCharts.length];
        setCurrent(next);
        setPlaying(true);
    }

    function playPrev() {
        const idx = dummyCharts.findIndex((t) => t.id === current?.id);
        const prev = dummyCharts[(idx - 1 + dummyCharts.length) % dummyCharts.length];
        setCurrent(prev);
        setPlaying(true);
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-[#0b0b0b] dark:via-[#0b0b0b] dark:to-[#050505] text-gray-900 dark:text-gray-100">
            <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-12 gap-6">
                {/* Sidebar */}
                <aside className="hidden lg:block col-span-12 md:col-span-3 lg:col-span-2">
                    <div className="sticky mt-8 space-y-6">
                        <nav className="space-y-2">
                            {[
                                { name: "Discover", icon: <FiSearch /> },
                                { name: "Charts", icon: <BsMusicNoteList /> },
                                { name: "Albums", icon: <BsHeadphones /> },
                                { name: "Playlists", icon: <BsMusicNoteList /> },
                            ].map((item) => (
                                <button
                                    key={item.name}
                                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-800 flex items-center gap-3"
                                >
                                    <span className="text-lg">{item.icon}</span>
                                    <span className="font-medium">{item.name}</span>
                                </button>
                            ))}
                        </nav>

                        <div className="mt-4">
                            <h3 className="text-xs text-gray-500 uppercase">Your Library</h3>
                            <ul className="mt-2 space-y-1 text-sm">
                                <li className="px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-neutral-800">Liked Songs</li>
                                <li className="px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-neutral-800">Recently Played</li>
                                <li className="px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-neutral-800">Made For You</li>
                            </ul>
                        </div>
                    </div>
                </aside>

                {/* Main */}
                <main className="col-span-12 md:col-span-9 lg:col-span-10 space-y-12">
                    {/* <header className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-3 w-full md:w-2/3">
                            <div className="relative w-full">
                                <FiSearch className="absolute left-3 top-3 text-gray-400" />
                                <input
                                    placeholder="Search songs, artists, albums"
                                    className="pl-10 pr-3 py-2 w-full rounded-full border border-gray-200 dark:bg-[#0f0f0f] dark:border-neutral-800"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button className="px-3 py-1 rounded-full bg-gray-200 dark:bg-neutral-800">Upgrade</button>
                            <div className="w-9 h-9 rounded-full bg-gray-300 dark:bg-neutral-700" />
                        </div>
                    </header> */}

                    {/* Discover */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold">Discover</h2>
                            <a className="text-sm text-red-600">See all</a>
                        </div>

                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {dummyDiscover.map((card) => (
                                <div key={card.id} className="min-w-[200px] bg-white dark:bg-[#101010] rounded-lg p-3 shadow-sm">
                                    <div className="w-full h-44 rounded-md overflow-hidden mb-3">
                                        <img src={card.cover} alt={card.title} className="w-full h-full object-cover" />
                                    </div>
                                    <h3 className="font-semibold">{card.title}</h3>
                                    <p className="text-sm text-gray-500">{card.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Charts + Albums */}
                    <div className="grid grid-cols-12 gap-6">
                        <section className="col-span-12 lg:col-span-5">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-xl font-bold">Charts</h3>
                                <a className="text-sm text-red-600">See all</a>
                            </div>

                            <ul className="space-y-3">
                                {dummyCharts.map((t) => (
                                    <li key={t.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-neutral-900">
                                        <div className="w-12 h-12 rounded overflow-hidden flex-shrink-0">
                                            <img src={t.cover} alt={t.title} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <div className="text-sm font-semibold">{t.title}</div>
                                                    <div className="text-xs text-gray-500">{t.artist}</div>
                                                </div>
                                                <div className="text-xs text-gray-500">{t.duration}</div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className="col-span-12 lg:col-span-7">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-xl font-bold">Albums</h3>
                                <a className="text-sm text-red-600">See all</a>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {dummyAlbums.map((al) => (
                                    <div key={al.id} className="rounded-lg overflow-hidden bg-white dark:bg-[#0f0f0f] shadow-sm">
                                        <div className="w-full h-48 overflow-hidden">
                                            <img src={al.cover} alt={al.title} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="p-3">
                                            <div className="font-semibold">{al.title}</div>
                                            <div className="text-xs text-gray-500">{al.artist}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* New Releases */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold">New Releases</h2>
                            <a className="text-sm text-red-600">See all</a>
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {dummyAlbums.slice(0, 6).map((al) => (
                                <div key={al.id} className="min-w-[180px] bg-white dark:bg-[#101010] rounded-lg p-3 shadow-sm">
                                    <img src={al.cover} alt={al.title} className="w-full h-40 object-cover rounded-md mb-2" />
                                    <h3 className="text-sm font-semibold">{al.title}</h3>
                                    <p className="text-xs text-gray-500">{al.artist}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Made for You */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold">Made for You</h2>
                            <a className="text-sm text-red-600">See all</a>
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {dummyDiscover.slice(0, 5).map((mix) => (
                                <div key={mix.id} className="min-w-[180px] bg-white dark:bg-[#101010] rounded-lg p-3 shadow-sm">
                                    <img src={mix.cover} alt={mix.title} className="w-full h-40 object-cover rounded-md mb-2" />
                                    <h3 className="text-sm font-semibold">{mix.title}</h3>
                                    <p className="text-xs text-gray-500">Personalized</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Popular Artists */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold">Popular Artists</h2>
                            <a className="text-sm text-red-600">See all</a>
                        </div>
                        <div className="flex gap-6 overflow-x-auto pb-2">
                            {dummyArtists.map((artist) => (
                                <div key={artist.id} className="min-w-[120px] text-center">
                                    <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-2">
                                        <img src={artist.cover} alt={artist.name} className="w-full h-full object-cover" />
                                    </div>
                                    <p className="text-sm font-medium">{artist.name}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Podcasts */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold">Podcasts</h2>
                            <a className="text-sm text-red-600">See all</a>
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {dummyPodcasts.map((pod) => (
                                <div key={pod.id} className="min-w-[200px] bg-white dark:bg-[#101010] rounded-lg p-3 shadow-sm">
                                    <img src={pod.cover} alt={pod.title} className="w-full h-40 object-cover rounded-md mb-2" />
                                    <h3 className="text-sm font-semibold">{pod.title}</h3>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>
            </div>

            {/* Player Bar */}
            <div className="fixed bottom-4 left-0 right-0 px-4">
                <div className="max-w-7xl mx-auto bg-white dark:bg-[#0b0b0b] rounded-2xl shadow-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded overflow-hidden">
                            <img src={current?.cover} alt={current?.title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <div className="font-semibold">{current?.title}</div>
                            <div className="text-sm text-gray-500">{current?.artist}</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button onClick={playPrev} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800">
                            <FaStepBackward />
                        </button>
                        <button onClick={togglePlay} className="p-3 rounded-full bg-red-600 text-white shadow-md">
                            {playing ? <FaPause /> : <FaPlay />}
                        </button>
                        <button onClick={playNext} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800">
                            <FaStepForward />
                        </button>
                    </div>

                    <div className="w-40 hidden md:block">
                        <input type="range" className="w-full" />
                    </div>
                </div>
            </div>
        </div>
    );
}
