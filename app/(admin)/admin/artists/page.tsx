import MobileSearchBar from "@/components/search/MobileSearchBar";
import NewArtistForm from "@/components/Forms/newArtistForm";
import { Artist } from "@/types/Artist";
import { fetchArtists } from "@/services/tracks";
import Image from "next/image";


const NewArtist = async () => {
    const artists: Artist[] = await fetchArtists();
    return (
        <div className="flex flex-col w-full space-y-6">
            <div className="w-1/2 justify-between  flex">
                <NewArtistForm />
                <MobileSearchBar />
            </div>
            {artists && artists.length &&
                <div className="grid grid-cols-4 gap-y-4  p-2">
                    {artists.map((artist, index) => (
                        <div className="flex flex-col">
                            <div key={index} className="items-start justify-start h-full w-70 p-2 space-y-2 backdrop-blur-2xl bg-[#111111c5] flex flex-col relative cursor-pointer rounded-t-2xl ">
                                <Image
                                    src={`/uploads/artist/${artist.path}`}
                                    width={500}
                                    height={500}
                                    key={artist._id}
                                    className=" w-full h-full object-cover rounded-2xl"
                                    alt=""
                                />
                                <p key={index} className="text-white text-xl font-thin text-center w-full">{artist.name}</p>
                            </div>
                            {/* <artistActionsCard artist={artist} /> */}
                        </div>
                    ))}
                </div>}
        </div>
    );
}

export default NewArtist;