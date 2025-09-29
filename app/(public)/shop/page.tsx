"use client";
import { useRef, useState } from "react";
import Loader from "@/components/loader/Loader";

// Icons
import { BsEye, BsShop } from "react-icons/bs";
import { FaAngleDown, FaTshirt, FaShoppingBag, FaGlasses } from "react-icons/fa";
import { GiConverseShoe, GiTrousers } from "react-icons/gi";
import { BiCartAdd } from "react-icons/bi";

// GSAP
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import SwaggDonught from "@/components/Modals/SwaggDonught";
import { PiBaseballCap, PiBaseballCapFill, } from "react-icons/pi";
import { RiGlassesLine } from "react-icons/ri";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, CustomEase);

const Store = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [showRadial, setShowRadial] = useState(false);

    useGSAP(() => {
        const items = gsap.utils.toArray<HTMLDivElement>(".shopItems");

        items.forEach((item) => {
            const shopItem = item.querySelectorAll(".shopItem");

            gsap.timeline({
                scrollTrigger: {
                    trigger: item,
                    start: "top 50%",
                    end: "bottom 70%",
                    scrub: 1,
                },
            }).fromTo(
                shopItem,
                { opacity: 0.7, scale: 0.8 },
                { opacity: 1, scale: 1, duration: 0.05, ease: "power2.in" }
            );
        });
    }, []);

    const categories = [
        { name: "T-Shirts", icon: <FaTshirt /> },
        { name: "Shoes", icon: <GiConverseShoe /> },
        { name: "Hats", icon: <PiBaseballCapFill /> },
        { name: "Pants", icon: <GiTrousers /> },
        { name: "Bags", icon: <FaShoppingBag /> },
        { name: "Glasses", icon: <FaGlasses /> },
    ];

    return (
        <>
            <Loader />
            <div ref={containerRef} className="h-full w-full mx-auto px-4 lg:px-8">
                <div className="typewriter flex justify-center items-center w-[67%] sm:w-full pt-6">
                    <h2 className="text-2xl font-thin tracking-tight text-black border-black dark:border-white dark:dark:text-white">
                        Welcome to the shop ...
                    </h2>
                </div>

                {/* Shops Button */}
                <div
                    className="shadow-2 z-90 fixed shadow-[#b1b0b0] dark:shadow-none mt-4 w-30 justify-center items-center ml-auto flex space-x-2 backdrop-blur-lg dark:bg-[#0f0f0f5b] rounded-2xl p-1 cursor-pointer"
                    onClick={() => setShowRadial(!showRadial)}
                >
                    <div className="p-2 rounded-2xl backdrop-blur-lg dark:bg-[#0f0f0f5b]">
                        <BsShop size={15} color="red" />
                    </div>
                    <p className="dark:text-white text-black font-light text-xl">Shops</p>
                    <FaAngleDown color="white" size={15} />
                </div>

                {/* Radial Menu */}
                {showRadial && (
                    <SwaggDonught categories={categories} setShowRadial={setShowRadial} showRadial={showRadial} />
                )}

                {/* Products Grid */}
                <div className="scroll-smooth mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                    {Array.from({ length: 12 }, (_, index) => (
                        <div key={index} className="shopItems overflow-hidden">
                            <div
                                key={index}
                                className="shopItem group relative space-y-4 backdrop-blur-lg dark:bg-[#0f0f0f5b] bg-white/40 shadow-2 rounded-2xl p-2 py-4 mt-4"
                            >
                                <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-2xl lg:h-80">
                                    <img
                                        src={`/images/clothes/c${index % 8 + 1}.jpg`}
                                        alt={`Basic Tee ${index + 1} `}
                                        className="h-full w-full object-cover lg:h-full lg:w-full"
                                    />
                                </div>
                                <div className="mt-4 text-sm px-4 flex justify-between items-center">
                                    <h3 className="text-sm dark:text-white text-black">
                                        Basic Tee {index + 1}
                                    </h3>

                                    <p className="font-small text-red-500">Mk15,000</p>

                                    <div className="flex space-x-4 items-center justify-center">
                                        <BsEye size={20} className="fill-[red] dark:fill-[#f11f1f]" />

                                        <p className="text-sm font-medium rounded-full">
                                            <BiCartAdd
                                                size={20}
                                                className="fill-[red] dark:fill-[#f11f1f]"
                                            />
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Store;

