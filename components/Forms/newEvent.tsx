"use client"


import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BsPlus, BsSoundwave, BsTrash2, BsX, BsXCircle } from "react-icons/bs";
import { createEvent } from "@/services/event";
import { FaFileVideo } from "react-icons/fa";
import SuccessModal from "../Modals/SuccessModal";



const NewEventForm = () => {
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [imageFile, setImageFile] = useState<File>();
    const [videoFile, setVideoFile] = useState<File>();
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const router = useRouter();



    const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // Prevent the default form submission behavior
        try {
            // Send POST request to the API
            const formData = new FormData(e.currentTarget);
            formData.append('image', imageFile as File)
            formData.append('video', videoFile as File)
            // const response = await createEvent(formData);
            const response: any = await fetch(`http://localhost:3000/api/event/new`, {
                method: "POST",
                body: formData,
            });
            const res = await response.json();
            console.log("Response => ", res)
            if (res.status) {
                setShowSuccessModal(true)
                setSuccessMessage(res.message || "Event created successfully!");
                e.currentTarget?.reset(); // Reset the form after submission
                return;
            } else {
                setErrorMessage(res.message || "Failed to create event.");
                setShowErrorModal(true)
            }
        } catch (error: unknown) {
            console.log(error)
            setErrorMessage(
                "An error occurred while creating the event."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {!showForm &&
                <div
                    className="flex max-w-40 w-40 space-x-4  p-2 item-center justify-center hover:cursor-pointer"
                    onClick={() => { setShowForm(!showForm) }}
                >
                    <div className="w-full flex space-x-4 items-center">
                        {
                            !showForm &&
                            <button
                                className="cursor-pointer text-white bg-red-500 rounded-2xl px-4 py-2"
                                onClick={() => { setShowForm(true) }}
                            >New Event +</button>
                        }
                    </div>
                </div>
            }

            <div className={`absolute z-200 top-0 mx-auto w-11/12 rounded-2xl border border-stroke bg-white dark:bg-[#222] shadow-default dark:border-strokedark dark:bg-boxdark ${showForm ? 'block' : 'hidden'}`}>
                <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark flex justify-between items-center">
                    <h3 className="font-medium text-black dark:text-white">
                        Add a new event
                    </h3>
                    <div className="bg-primary w-9 h-9 p-3 rounded-full flex items-center justify-center cursor-pointer" onClick={() => { setShowForm(false) }}>
                        <BsX size={30} color="white" />
                    </div>
                </div>
                <form onSubmit={handleCreate}>
                    <div className="p-6.5">
                        <div className="space-y-6 w-full flex flex-col mb-4">
                            <div className="flex justify-between w-full">
                                {/* Title */}
                                <div className="w-[45%]">
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Enter the event name"
                                        className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                {/* Venue */}
                                <div className="w-[45%]">
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Venue
                                    </label>
                                    <input
                                        type="text"
                                        id="venue"
                                        name="venue"
                                        placeholder="Enter the venue name"
                                        className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="flex w-full justify-between">
                                <div className="w-[45%] flex justify-between">
                                    <div className="w-[45%] flex flex-col">
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Ticket Name
                                        </label>
                                        <input
                                            type="text"
                                            id="ticket_name"
                                            name="ticket_name"
                                            placeholder="Enter the ticket name"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div className="w-[45%] flex flex-col">
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Ticket Price
                                        </label>
                                        <input
                                            type="number"
                                            id="ticket_price"
                                            name="ticket_price"
                                            placeholder="Enter the ticket price"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>
                                <div className="w-[45%] flex flex-col">
                                    <label htmlFor="nobody" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Save ticket
                                    </label>
                                    <div className="w-full flex justify-between items-center">
                                        <div className="w-3/4 dark:text-white">Tickets registered 2</div>
                                        <button className="p-2 w-30 rounded-xl bg-red-400 text-white">
                                            + Add Ticket
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full flex justify-between">
                                <div className="flex justify-between w-[45%]">
                                    {/* Date */}
                                    <div className="w-[45%]">
                                        <label htmlFor="featuring" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Date
                                        </label>
                                        <input
                                            type="date"
                                            id="date"
                                            name="date"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    {/* Time */}
                                    <div className='w-[45%]'>
                                        <label htmlFor="categories" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Time
                                        </label>
                                        <input
                                            type="time"
                                            id="time"
                                            name="time"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-between w-[45%]">
                                    {/* Latitude */}
                                    <div className="w-[45%]">
                                        <label htmlFor="featuring" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Latitude
                                        </label>
                                        <input
                                            type="text"
                                            id="lat"
                                            name="lat"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    {/* Longitude */}
                                    <div className='w-[45%]'>
                                        <label htmlFor="categories" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Longitude
                                        </label>
                                        <input
                                            type="text"
                                            id="long"
                                            name="long"
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex w-full justify-between">
                                <div className="flex justify-between w-[45%]">
                                    {/* Album ID */}
                                    <div className="w-full">
                                        <label htmlFor="albumID" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Event details
                                        </label>
                                        <textarea
                                            id="details"
                                            name="details"
                                            rows={10}
                                            className="w-full mt-2 px-4 py-2 border rounded-md text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500"
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="flex w-[45%] justify-between">
                                    <div className="flex flex-col  w-[45%]">
                                        <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                                            Select event image
                                        </label>

                                        <label htmlFor="dropzone-imageFile" className="flex flex-col items-center justify-center w-full h-60 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50  hover:bg-gray-100 dark:bg-[#333]">
                                            {
                                                imageFile ? <p className="text-white text-xl">{imageFile.name}</p> :
                                                    <>
                                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                            <svg className="w-8 h-8 mb-4 text-black dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                                                            </svg>
                                                            <p className="mb-2 text-sm text-black dark:text-white"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                                            <p className="text-xs text-black dark:text-white"> PNG or JPG (MAX. 800x400px)</p>
                                                        </div>
                                                        <input id="dropzone-imageFile" type="file" className="hidden" onChange={(e) => { setImageFile(e.target.files?.[0]) }} />
                                                    </>
                                            }
                                        </label>
                                    </div>
                                    <div className="flex flex-col  w-[45%]">
                                        <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                                            Select event video
                                        </label>

                                        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-60 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50  hover:bg-gray-100 dark:bg-[#333]">
                                            {
                                                videoFile ? <p className="text-white text-xl">{videoFile.name}</p> :
                                                    <>
                                                        <div className="flex flex-col items-center space-y-4 justify-center pt-5 pb-6">
                                                            <FaFileVideo size={40} className="fill-black dark:fill-white" />
                                                            <p className="mb-2 text-sm text-black dark:text-white"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                                            <p className="text-xs text-black dark:text-white"> MP4 or AVI (MAX. 800x400px)</p>
                                                        </div>
                                                        <input id="dropzone-file" type="file" className="hidden" onChange={(e) => { setVideoFile(e.target.files?.[0]) }} />
                                                    </>
                                            }
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex mb-12 w-full justify-center rounded bg-red-500 p-3 font-medium text-black hover:bg-opacity-90">
                            Register
                        </button>
                    </div>
                </form>
            </div>

            <SuccessModal
                isOpen={showSuccessModal}
                onClose={() => { setShowSuccessModal(false); router.refresh() }}
                message={successMessage}
                title="Event saved"
                url="/admin/events"
            />
        </>
    );
}

export default NewEventForm;