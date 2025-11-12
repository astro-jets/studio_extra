import Link from "next/link";
import { FaMusic, FaCompactDisc, FaPodcast, FaStar, FaList } from "react-icons/fa";

export default function Sidebar() {
    const navItems = [
        { name: "Tracks", icon: <FaMusic />, href: "/dashboard/tracks" },
        { name: "Albums", icon: <FaCompactDisc />, href: "/dashboard/albums" },
        { name: "Playlists", icon: <FaList />, href: "/dashboard/playlists" },
        { name: "Podcasts", icon: <FaPodcast />, href: "/dashboard/podcasts" },
        { name: "Genres", icon: <FaStar />, href: "/dashboard/genres" },
    ];

    return (
        <aside className="w-64 bg-white dark:bg-[#101010] p-6 flex flex-col">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-red-600">Studio X Admin</h1>
            </div>
            <nav className="flex-1 space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-800 transition"
                    >
                        <span className="text-lg">{item.icon}</span>
                        <span className="font-medium">{item.name}</span>
                    </Link>
                ))}
            </nav>
        </aside>
    );
}
