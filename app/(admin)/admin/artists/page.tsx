import MobileSearchBar from "@/components/search/MobileSearchBar";
import NewArtistForm from "@/components/Forms/newArtistForm";
import { fetchArtists } from "@/services/tracks";
import { Artist } from "@/types/Artist";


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
                            <div key={artist._id} className="items-start justify-start h-full w-70 p-2 space-y-2 backdrop-blur-2xl bg-[#111111c5] flex flex-col relative cursor-pointer rounded-t-2xl ">
                                <img
                                    src={`/uploads/artist/${artist.path}`}
                                    key={artist._id}
                                    className=" w-full h-full object-cover rounded-2xl"
                                    alt=""
                                />
                                <p className="text-white text-xl font-thin text-center w-full">{artist.name}</p>
                            </div>
                            {/* <artistActionsCard artist={artist} /> */}
                        </div>
                    ))}
                </div>}
        </div>
    );
}

export default NewArtist;