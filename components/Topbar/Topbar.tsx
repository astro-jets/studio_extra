const Topbar = () => {
    return (
        <div className="h-20 w-full hidden md:flex items-center justify-between space-x-6 px-4">
            <p className="text-black dark:text-white text-sm w-1/3 pl-3 border-0 border-l-2 border-l-red-600">
                Top Artists This Year
            </p>
            {/* <MobileSearchBar /> */}
            <div className="flex justify-between items-center w-[12%]">
                {/* <BsGear size={20} color="white" />
                <BsBell size={20} color="white" /> */}
                <img src="/images/cards/cards-01.png" className="w-10 h-10 object-cover rounded-full border-[1px] border-red-600" alt="" />
            </div>
        </div>
    );
}

export default Topbar;