import TrackActionsCard from "@/components/Cards/trackactionsCard";
import NewTrackForm from "@/components/Forms/newTrack";
import MobileSearchBar from "@/components/search/MobileSearchBar";
import { fetchAlbumArts, fetchArtists, fetchTracks } from "@/services/tracks";
import { Track } from "@/types/Track";

const NewTrack = async () => {
    const albums = await fetchAlbumArts();
    const artists = await fetchArtists();
    const tracks: Track[] = await fetchTracks()
    console.log("tracks => ", tracks)
    return (

        <div className="flex flex-col w-full space-y-6">
            <div className="w-1/2 justify-between  flex">
                <NewTrackForm
                    albums={albums}
                    artists={artists}
                />
                <MobileSearchBar />
            </div>
            {tracks && tracks.length &&
                <div className="grid grid-cols-5 gap-y-4  p-2">
                    {tracks.map((track, index) => (
                        <div className="flex flex-col">
                            <div key={track._id} className="items-start justify-start h-full w-50 p-2 space-y-2 backdrop-blur-2xl bg-[#111111c5] flex flex-col relative cursor-pointer rounded-t-2xl ">
                                <img
                                    src={`/uploads/albumart/${track.albumArtUrl}`}
                                    key={track._id}
                                    className=" w-full h-full object-cover rounded-2xl"
                                    alt=""
                                />
                                <p className="text-white text-xl font-thin text-center w-full">{track.title}</p>
                            </div>
                            <TrackActionsCard track={track} />
                        </div>
                    ))}
                </div>}
        </div>
    );
}

export default NewTrack;