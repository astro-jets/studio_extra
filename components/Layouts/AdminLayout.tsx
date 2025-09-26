import Loader from "../loader/Loader";
import AdminSidebar from "../Sidebars/AdminSidebar";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Loader />


            <div className="h-screen w-full   bg-no-repeat bg-cover bg-[url('/images/x.jpg')] md:mt-0 p-0">
                <div className="relative backdrop-blur-lg bg-white/40 dark:bg-[#0f0f0f94] shadow-2 shadow-[#b1b0b0] dark:shadow-none h-full w-full  flex flex-row justify-between ">
                    <AdminSidebar />
                    {/* Main */}
                    <div className="overflow-y-auto overflow-x-hidden custom-scrollbar backdrop-blur-lg h-full p-4 w-[82%] ml-auto flex flex-col justify-around">
                        {/* main content */}
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
}
