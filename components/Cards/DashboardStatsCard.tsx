import React, { ReactNode } from "react";

interface CardDataStatsProps {
    title: string;
    total: string;
    children: ReactNode;
}

const CardDataStats: React.FC<CardDataStatsProps> = ({
    title,
    total,
    children,
}) => {
    return (
        <div className=" backdrop-blur-2xl bg-[#222]/30 min-w-50 w-full h-full rounded-3xl border border-stroke bg-primary px-7.5 py-6 shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-meta-2 dark:bg-[#111]/80">
                {children}
            </div>

            <div className="mt-4 flex items-end justify-between">
                <div>
                    <h4 className="text-title-md font-bold text-white">
                        {total}
                    </h4>
                    <span className="text-white text-sm font-medium">{title}</span>
                </div>
            </div>
        </div>
    );
};

export default CardDataStats;
