import React from "react";

export default function Topbar() {
    return (
        <header className="h-16 px-6 flex items-center justify-between bg-white dark:bg-[#101010] shadow-sm">
            <div className="text-lg font-semibold">Dashboard</div>
            <div className="flex items-center gap-4">
                <input
                    type="text"
                    placeholder="Search..."
                    className="px-3 py-1 rounded-full border border-gray-200 dark:border-neutral-700 dark:bg-[#0b0b0b]"
                />
                <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-neutral-700" />
            </div>
        </header>
    );
}
