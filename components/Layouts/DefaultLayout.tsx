
import Sidebar from "../Sidebars/DefaultSidebar";
import { BsBell, BsGear } from "react-icons/bs";
import Topbar from "../Topbar/Topbar";
import Loader from "../loader/Loader";

export default function DefaultLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Loader />


            <div className="w-full h-full bg-no-repeat bg-cover bg-[url('/images/x.jpg')] md:mt-0 p-0">
                <div className="backdrop-blur-lg bg-white/40 dark:bg-[#0f0f0f94] shadow-2 shadow-[#b1b0b0] dark:shadow-none h-full w-full  flex flex-row justify-between ">
                    <Sidebar />
                    {/* Main */}
                    <div className="relative backdrop-blur-lg h-full pb-4 w-full md:w-[85%]  flex flex-col md:rounded-tl-[30px] rounded-bl-[30px]">
                        {/* Topbar */}
                        <Topbar />

                        {/* main content */}
                        <div className="flex justify-around h-full w-full overflow-hidden">
                            {children}

                            {/* <div className="hidden lg:block">
                                {/* <RightSideBar /> 
                            </div> 
                            */}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
