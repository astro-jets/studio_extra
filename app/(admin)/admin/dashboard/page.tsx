import CardDataStats from "@/components/Cards/DashboardStatsCard";
import { data } from "framer-motion/client";
import { BiDollar, BiSolidComment } from "react-icons/bi";
import { BsBarChart, BsCurrencyDollar, BsPeople, BsSoundwave, BsWindowDesktop } from "react-icons/bs";

const Dashboard = () => {
    return (
        <>
            <div className="w-full flex-col flex space-y-2">
                <h1 className="px-2 text-white text-2xl font-thin">Stats this week</h1>
                <div className="w-full h-20 grid grid-cols-5 gap-4">

                    <CardDataStats title="Tracks Uploaded" total={'3002'}>
                        <BsSoundwave color="#ff8e25" size={20} />
                    </CardDataStats>

                    <CardDataStats title="Posts Engangement" total={'+86%'}>
                        <BiSolidComment size={20} color={'#ff8e25'} />
                    </CardDataStats>

                    <CardDataStats title="Users Registered" total={'200'}>
                        <BsPeople size={20} color={'#ff8e25'} />
                    </CardDataStats>

                    <CardDataStats title="Revenue" total={'200000'}>
                        <BiDollar size={20} color={'#ff8e25'} />
                    </CardDataStats>

                    <CardDataStats title="Reports" total={'+3'}>
                        <BsBarChart size={20} color={'#ff8e25'} />
                    </CardDataStats>
                </div >
            </div >
        </>
    );
}

export default Dashboard;