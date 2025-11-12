"use client"
import { useState } from 'react';
const albumArts = [
    { name: 'still stonned on ocean', path: '/images/albumart/cur.jpg' },
    { name: 'GNX', path: '/images/albumart/gnx.jpg' },
    { name: 'Off season', path: '/images/albumart/offseason.jpg' },
]
const AlbumArtSelector = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredArts, setFilteredArts] = useState(albumArts);

    const handleSearchChange = (e: any) => {
        const query = e.target.value;
        setSearchQuery(query);

        const filtered = albumArts.filter(art =>
            art.name.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredArts(filtered);
    };

    return (
        <div className="w-full items-center justify-center flex-col flex space-y-6 px-4">
            <div className="text-lg font-thin">Select an Album art</div>
            <div className="w-[45%]">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                    Search
                </label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    placeholder="Enter the track title"
                    className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 focus:ring-2 focus:ring-blue-500"
                    value={searchQuery}
                    onChange={handleSearchChange}
                />
            </div>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
                {
                    filteredArts.map(art => (
                        <div key={art.name} className="flex flex-col h-60 overflow-hidden rounded-2xl shadow-1 shadow-gray-400">
                            <img src={art.path} alt={art.name} />
                            <p className="text-sm">{art.name}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default AlbumArtSelector;
