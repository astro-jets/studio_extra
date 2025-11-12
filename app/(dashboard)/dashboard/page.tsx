// app/admin/page.tsx
"use client";
import React from "react";

export default function AdminHome() {
    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Welcome to Studio X Admin</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-xl bg-white dark:bg-neutral-900 shadow">
                    <h3 className="text-lg font-semibold">Tracks</h3>
                    <p className="text-sm text-gray-500">Manage all uploaded tracks</p>
                </div>
                <div className="p-6 rounded-xl bg-white dark:bg-neutral-900 shadow">
                    <h3 className="text-lg font-semibold">Albums</h3>
                    <p className="text-sm text-gray-500">Add or edit albums</p>
                </div>
                <div className="p-6 rounded-xl bg-white dark:bg-neutral-900 shadow">
                    <h3 className="text-lg font-semibold">Artists</h3>
                    <p className="text-sm text-gray-500">Edit artist profiles</p>
                </div>
            </div>
        </div>
    );
}
