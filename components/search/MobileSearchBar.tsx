"use client"

import { BsSearch } from "react-icons/bs";
const MobileSearchBar = () => {
    return (
        <div className="relative w-[70%] flex space-x-3 h-10 items-center">

            <input
                type="text"
                placeholder="search"
                className="w-full font-thin bg-transparent outline-none text-white px-3 py-3 border-b border-b-white border-0 placeholder:text-gray-700"
            />
            <div className="cursor-pointer absolute top-0 right-10 rounded-full p-2 backdrop-blur-2xl bg-[#ff0000de] flex items-center justify-center overflow-hidden">
                <BsSearch className="relative fill-black dark:fill-white " size={20} color="white" />
            </div>
        </div>
    );
}

export default MobileSearchBar;