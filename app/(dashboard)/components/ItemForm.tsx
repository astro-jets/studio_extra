"use client";
import React, { useState } from "react";

interface ItemFormProps {
    initialData?: { title: string, artist: string; cover: string; };
    onSubmit: (data: { title: string, artist: string; cover: string; }) => void;
    onClose: () => void;
}

export default function ItemForm({ initialData, onSubmit, onClose }: ItemFormProps) {
    const [formData, setFormData] = useState(initialData || { title: "", artist: "", cover: "" });

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        onSubmit(formData);
    }

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <form className="bg-white dark:bg-[#101010] p-6 rounded-lg w-96 space-y-4" onSubmit={handleSubmit}>
                <h2 className="text-xl font-bold">{initialData ? "Edit Item" : "Add New Item"}</h2>
                <input
                    name="title"
                    placeholder="Title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded border border-gray-300 dark:border-neutral-700"
                />
                <input
                    name="artist"
                    placeholder="Artist / Host"
                    value={formData.artist}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded border border-gray-300 dark:border-neutral-700"
                />
                <input
                    name="cover"
                    placeholder="Cover Image URL"
                    value={formData.cover}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded border border-gray-300 dark:border-neutral-700"
                />
                <div className="flex justify-end gap-2">
                    <button type="button" onClick={onClose} className="px-3 py-1 rounded bg-gray-300 dark:bg-neutral-700">Cancel</button>
                    <button type="submit" className="px-3 py-1 rounded bg-red-600 text-white">Save</button>
                </div>
            </form>
        </div>
    );
}
