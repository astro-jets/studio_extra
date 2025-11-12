import NewPlaylistForm from "@/components/Forms/newPlaylistForm";
import { fetchTracks } from "@/services/tracks";


const NewPlaylist = async () => {
    const allTracks = await fetchTracks();
    return (
        <NewPlaylistForm tracks={allTracks} />
    );
}

export default NewPlaylist;