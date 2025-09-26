import Loader from "@/components/loader/Loader";
import { fetchArtists } from "@/services/tracks";
import Link from "next/link";
import { BsPeople } from "react-icons/bs";

const Artists = async () => {
    const artists: any[] = await fetchArtists();
    return (
        <>
            <Loader />
            <div className="w-full min-h-screen bg-no-repeat bg-cover bg-[url('/images/x.jpg')] md:mt-0 p-0">
                <div className="w-full min-h-screen backdrop-blur-lg bg-white/40 dark:bg-[#0f0f0f94] ">
                    <div className="p-4 pb-20 w-full h-full space-y-2 min-h-screen">
                        <div className="flex w-full items-center space-x-2">
                            <BsPeople size={20} className="fill-black dark:fill-white" />
                            <h2 className="text-xl font-thin tracking-tight text-black dark:text-white">Featured Artists</h2>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            {artists.map((artist, index) => (
                                <Link
                                    key={index}
                                    href={`/artists/${artist._id}`}
                                    className="rounded-2xl"
                                //dark:shadow-[#635b5b] shadow-[#222]  shadow-1
                                >
                                    <div className="w-full flex flex-col items-center">
                                        {/* Artist Image */}
                                        <div className="w-25 h-25 mx-auto rounded-full overflow-hidden">
                                            <img
                                                src={`/uploads/artist/${artist.path}`}
                                                alt="Artist"
                                                className="object-cover w-25 h-25"
                                            />
                                        </div>
                                        <h3 className="text-lg font-medium text-white mt-2">{artist.name}</h3>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Artists;
