"use client"


import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BsPlus, BsSoundwave, BsX } from "react-icons/bs";

const initialAsset = {
    name: '', path: '',
}
const NewAlbumArt = () => {
    const [file, setFile] = useState<File>();
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(true);
    const [formData, setFormData] = useState(initialAsset);

    const handleSubmit = async () => {
        console.log("Form Data => ", formData)
        if (!file) {
            return
        }
        if (!formData.name) {
            return
        }
        const data = new FormData();
        data.append('file', file);
        data.append('name', formData.name);
        console.log("Req => ", data)
        setLoading(true)
        const res = await fetch(`http://localhost:3000/api/albumart/new`, {
            method: "POST",
            body: data,
        });
        console.log("Res => ", res)
        const result = await res.json();
        console.log("Result => ", result)
        if (result.status) {
            setFormData(initialAsset);
            setLoading(false)
        } else {
            setLoading(false)
        }
    }

    return (
        <>
            {!showForm &&
                <div
                    className="flex space-x-4 w-full p-2 item-center justify-center hover:cursor-pointer"
                    onClick={() => { setShowForm(!showForm) }}
                >
                    <span className="w-8 h-8 bg-stroke rounded-full p-2 flex items-center justify-center">
                        <BsPlus color="white" size={30} />
                    </span>
                    <p className="text-xl text-black dark:text-black">
                        {showForm ? 'cancel entry' : 'add a new asset'}
                    </p>
                </div>
            }
            {showForm &&
                <div className="rounded-2xl border border-stroke bg-white dark:bg-[#222] shadow-default dark:border-strokedark dark:bg-boxdark">
                    <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark flex justify-between items-center">
                        <h3 className="font-medium text-black dark:text-white">
                            Add a new album art
                        </h3>
                        <div className="bg-primary w-9 h-9 p-3 rounded-full flex items-center justify-center cursor-pointer" onClick={() => { setShowForm(false) }}>
                            <BsX size={30} color="white" />
                        </div>
                    </div>
                    <form >
                        <div className="p-6.5">
                            <div className="space-y-6 w-full flex flex-col justify-between mb-4">
                                <div className="flex justify-between w-full">
                                    {/* Title */}
                                    <div className="w-full">
                                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            id="title"
                                            name="title"
                                            placeholder="Enter the track title"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 focus:ring-2 focus:ring-blue-500"
                                            onChange={(e) => {
                                                setFormData({
                                                    ...formData,
                                                    name: e.target.value
                                                })
                                            }}
                                            value={formData.name}
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-between w-full">


                                    <div className="flex flex-col  w-full">
                                        <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                                            Select asset image
                                        </label>
                                        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-60 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50  hover:bg-gray-100">
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                <svg className="w-8 h-8 mb-4 text-black-500 dark:text-black-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                                    <path stroke="currentColor" stroke-linecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                                                </svg>
                                                <p className="mb-2 text-sm text-black-500 dark:text-black-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                                <p className="text-xs text-black-500 dark:text-black-400"> PNG or JPG (MAX. 800x400px)</p>
                                            </div>
                                            <input id="dropzone-file" type="file" className="hidden" onChange={(e) => { setFile(e.target.files?.[0]) }} />
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <button type="button" className="flex w-full justify-center rounded bg-primary p-3 font-medium text-black hover:bg-opacity-90"
                                onClick={handleSubmit}>
                                Register
                            </button>
                        </div>
                    </form>
                </div>
            }
        </>
    );
}

export default NewAlbumArt;