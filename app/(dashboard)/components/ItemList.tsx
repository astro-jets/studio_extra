import React from "react";

interface ItemListProps {
    items: any[];
    columns: string[];
    onEdit: (item: any) => void;
    onDelete: (item: any) => void;
}

export default function ItemList({ items, columns, onEdit, onDelete }: ItemListProps) {
    return (
        <table className="w-full table-auto border-collapse">
            <thead>
                <tr className="bg-gray-200 dark:bg-[#101010]">
                    {columns.map((col) => (
                        <th key={col} className="p-3 text-left font-semibold">{col}</th>
                    ))}
                    <th className="p-3">Actions</th>
                </tr>
            </thead>
            <tbody>
                {items.map((item) => (
                    <tr key={item.id} className="border-b border-gray-200 dark:border-neutral-800">
                        {columns.map((col) => (
                            <td key={col} className="p-3">{item[col.toLowerCase()] || "-"}</td>
                        ))}
                        <td className="p-3 flex gap-2">
                            <button
                                className="px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                                onClick={() => onEdit(item)}
                            >
                                Edit
                            </button>
                            <button
                                className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                                onClick={() => onDelete(item)}
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
