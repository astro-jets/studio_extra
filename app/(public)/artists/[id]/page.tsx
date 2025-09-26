import { BsMic, BsVinyl } from "react-icons/bs";
import { FaMapMarker } from "react-icons/fa";
import Loader from "@/components/loader/Loader";
import Search from "@/components/search/Form";
import MobileSearchBar from "@/components/search/MobileSearchBar";
import RightSideBar from "@/components/sidbebar/Sidebar";

import { BsBell, BsGear } from "react-icons/bs";
import { Params } from "next/dist/shared/lib/router/utils/route-matcher";
import { fetchArtist } from "@/services/tracks";


const ArtistsPage = async ({ params }: { params: Params }) => {
    const id = params.id;
    const artist = await fetchArtist(id);
    return (
        <>
            <Loader />
            <div className="w-full h-full bg-no-repeat bg-cover bg-[url('/images/x.jpg')] md:mt-0 p-0">
                <div className="md:backdrop-blur-lg md:bg-white/40  h-full w-full  flex flex-row justify-between ">
                    {/* Sidebar */}
                    <div className=" backdrop-blur-lg hidden md:flex flex-col space-y-8 py-4 px-4 w-[15%] h-screen ">
                        <p className="text-3xl font-bold text-white">Studio <span className="text-red-500">X</span></p>
                        <ul className="flex flex-col w-full items-center space-y-4">
                            <li className="text-red-500 py-2 text-center w-11/12 rounded-[30px] backdrop-blur-lg bg-[#ffffff1c]">
                                Browse</li>
                            <li className="text-gray-200 w-11/12">Songs</li>
                            <li className="text-gray-200 w-11/12">Albums</li>
                            <li className="text-gray-200 w-11/12">Artists</li>
                        </ul>

                    </div>
                    {/* Main */}
                    <div className="relative bg-white/60 dark:bg-[#0f0f0fce] h-full pb-4 w-full md:w-[85%]  flex flex-col md:rounded-tl-[30px] md:rounded-bl-[30px]">
                        {/* Topbar */}
                        <div className="h-20 w-full hidden md:flex items-center justify-between space-x-6 px-4">
                            <p className="text-black dark:text-white text-sm w-1/3 pl-3 border-0 border-l-2 border-l-red-600">
                                Top Artists This Year
                            </p>
                            <MobileSearchBar />
                            <div className="flex justify-between items-center w-[12%]">
                                <BsGear size={20} color="white" />
                                <BsBell size={20} color="white" />
                                <img src="/images/cards/cards-01.png" className="w-10 h-10 object-cover rounded-full border-[1px] border-red-600" alt="" />
                            </div>
                        </div>

                        {/* main content */}
                        <div className="flex justify-around h-full w-full overflow-hidden md:py-10">
                            <div className="relative py-10 w-full dark:text-white text-black">
                                <div className="absolute top-0 w-full h-full bg-center bg-cover cover-image-artists">
                                    <span id="blackOverlay" className="w-full h-full absolute"></span>
                                </div>
                                <section className="relative py-16 bg-">
                                    <div className="container mx-auto px-4">
                                        <div className="relative flex flex-col min-w-0 break-words  w-full mb-6 shadow-xl rounded-lg "> {/*-mt-64*/}
                                            <div className="px-6">
                                                <div className="flex flex-wrap justify-center">
                                                    <div className="w-full lg:w-3/12 px-4 lg:order-2 flex justify-center">
                                                        <div className="relative">
                                                            <img alt="..."
                                                                src={`/uploads/artist/${artist.path}`}
                                                                className="shadow-xl w-50 h-50 object-cover rounded-full -my-20" />
                                                        </div>
                                                    </div>
                                                    <div className=" w-full text-center mt-32 flex flex-col space-y-4 items-center justify-center">
                                                        <h3 className="text-4xl font-semibold leading-normal text-blueGray-700 mb-2">
                                                            {artist.name}
                                                        </h3>
                                                        <div className="flex flex-col items-start space-y-2">
                                                            <div className="flex items-center justify-center space-x-4 ">
                                                                <FaMapMarker size={20} color="white" />
                                                                <p>Blantyre, Malawi</p>
                                                            </div>
                                                            <div className="flex items-center justify-center space-x-4 ">
                                                                <BsMic size={20} color="white" />
                                                                <p>Gospel Artist</p>
                                                            </div>
                                                            <div className="flex items-center justify-center space-x-2">
                                                                <BsVinyl size={20} color="white" />
                                                                <p>RnB, Soul, Worship</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="w-full lg:w-4/12 px-4 lg:order-3 lg:text-right lg:self-center">
                                                        <div className="py-6 px-3  sm:mt-0 flex items-center justify-center">
                                                            <button className="bg-red-500 active:bg-red-600 uppercase text-white font-bold hover:shadow-md shadow px-4 py-2 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150" type="button">
                                                                Follow +
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div className="w-full lg:w-4/12 px-4 lg:order-1">
                                                        <div className="flex justify-center ">
                                                            <div className="mr-4 p-3 text-center">
                                                                <span className="text-xl font-bold block uppercase tracking-wide text-blueGray-600">22</span>
                                                                <span className="text-sm text-blueGray-400">Followers</span>
                                                            </div>
                                                            <div className="mr-4 p-3 text-center">
                                                                <span className="text-xl font-bold block uppercase tracking-wide text-blueGray-600">10</span>
                                                                <span className="text-sm text-blueGray-400">Albums</span>
                                                            </div>
                                                            <div className="lg:mr-4 p-3 text-center">
                                                                <span className="text-xl font-bold block uppercase tracking-wide text-blueGray-600">89</span>
                                                                <span className="text-sm text-blueGray-400">Songs</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="mt-10 py-10 border-t border-blueGray-200 text-center">
                                                    <div className="flex flex-wrap justify-center">
                                                        <div className="w-full lg:w-9/12 px-4">
                                                            <p className="mb-4 text-lg leading-relaxed text-blueGray-700">
                                                                {artist.bio}
                                                                {/* <a href="#pablo" className="font-normal text-red-500">Show more</a> */}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ArtistsPage;