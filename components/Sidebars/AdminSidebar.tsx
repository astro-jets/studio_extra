"use client";
import { usePathname } from "next/navigation";

const navLinks = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Artists", path: "/admin/artists" },
    { name: "Albums", path: "/admin/albums" },
    { name: "Tracks", path: "/admin/tracks" },
    { name: "Events", path: "/admin/events" },
    { name: "Blogs", path: "/admin/blogs" },
    { name: "Podcasts", path: "/admin/podcasts" }, // updated route to avoid same as 'Tracks'
    { name: "Shop", path: "/admin/shop" },
];

const AdminSidebar = () => {
    const pathname = usePathname();

    return (
        <div className="fixed top-0 bottom-0 left-0 h-full w-[18%] z-[999] backdrop-blur-lg box-border py-4 px-4 space-y-8">
            <h1 className="text-3xl font-bold text-white">
                Studio <span className="text-red-500">X</span>
            </h1>

            <ul className="flex flex-col w-full items-center space-y-4">
                {navLinks.map((link) => {
                    const isActive = pathname === link.path;

                    return (
                        <li
                            key={link.path}
                            className={`w-11/12 text-center py-2 rounded-[30px] backdrop-blur-lg bg-[#ffffff1c] transition-all duration-200 ${isActive
                                ? "text-red-500 font-semibold"
                                : "text-gray-200 hover:text-red-500 hover:scale-105"
                                }`}
                        >
                            <a href={link.path}>{link.name}</a>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default AdminSidebar;
