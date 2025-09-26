
import TopTenCharts from "@/components/MusicCharts/TopTen";
import Loader from "@/components/loader/Loader";
import Search from "@/components/search/Form";
import MobileSearchBar from "@/components/search/MobileSearchBar";
// import RightSideBar from "@/components/sidbebar/Sidebar";
import TrendingSlider from "@/components/slider/trending/Trending";
import EventsSlider from "@/components/slider/events/Events";
import PodcastSlider from "@/components/slider/podcasts/Podcasts";
import Slider from "@/components/slider/top/Slider";
import { fetchEvents } from "@/services/event";
import { fetchSinglePlaylist } from "@/services/playlist";
import { fetchTracks } from "@/services/tracks";
import { Event } from "@/types/Event";
import { channelDetailsProps } from "@/types/video";

import { BsBell, BsGear, BsPeople, BsSearch } from "react-icons/bs";
import { LiaRecordVinylSolid } from "react-icons/lia";
import { Track } from "@/types/Track";

const albums = [
  { id: 1, name: "GNX", albumArt: '/images/albumart/gnx.jpg', artist: "Kendrick Lamar" },
  { id: 2, name: "Stil stonned ...", albumArt: '/images/albumart/cur.jpg', artist: "Curens$y" },
  { id: 3, name: "Off Season", albumArt: '/images/albumart/offseason.jpg', artist: "J.Cole" },
  { id: 4, name: "Free Spirit", albumArt: '/images/albumart/fs.jpg', artist: "Khalid" },
]
const artists = [
  { id: 1, name: "Apollo Brown", albumArt: '/images/users/apollo.jpg' },
  { id: 2, name: "Anita", albumArt: '/images/posts/x2.jpg', },
  { id: 3, name: "Sting Chizmo", albumArt: '/images/users/sting.jpg' },
  { id: 4, name: "Freddy Kruger", albumArt: '/images/posts/x4.jpg', },
]

export default async function Home() {
  const channelIds = [
    'UCv36EOUNAx2_l_5lmunaWNA',
    'UChjZB_B5f76x3ZkrASt348Q',
    'UCS_65yasWSBMLr5hPco3GxQ',
    'UCnPt6wUx9nmVcFWkV8fBUEg',
    'UC7BXdXFxVgMPKmBeDgx2QrQ',
    'UC1qC9CHrHw-m_xH73gRS0mw',
    'UCQ2bTOhnT-fttJV7PYXMFcA',
  ];
  // Senegalese French Rapper called Maggie live on BBC on 4/20/2025

  const fetchChannels = async () => {
    try {
      const API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY
      const fetchPromises = channelIds.map(async (channelId) => {
        try {
          const endpoint = `https://www.googleapis.com/youtube/v3/channels?key=${API_KEY}&id=${channelId}&part=snippet`;
          const response = await fetch(endpoint);
          return await response.json();
        } catch (error) { console.log(error) }
      });


      const allChannels = await Promise.all(fetchPromises);
      console.log("Channels => ", allChannels)
      return (allChannels.flatMap((data) => data?.items));
    } catch (error) {
      console.error('Error fetching channels:', error);
      // setError(error);
    }
  }
  const channels = await fetchChannels();
  const playlist = await fetchSinglePlaylist('top 100');
  const events: Event[] = await fetchEvents()
  const tracks: Track[] = await fetchTracks()
  return (
    <>
      {
        events && playlist && tracks &&
        <div className="flex justify-around h-full w-full overflow-hidden md:py-10">
          <Search />

          <div className="flex flex-col items-center space-y-4 md:space-y-10 w-full h-full  md:w-3/4 ">
            <div className="p-1">
              <div className="w-full max-h-[50vh] rounded-2xl flex items-center justify-center overflow-hidden">
                <Slider />
              </div>
            </div>
            <div className="flex flex-col space-y-6 h-full w-full">

              <div className="w-full md:h-[42vh] flex py-2 flex-col items-start overflow-hidden">
                <h2 className="text-xl px-4 font-thin tracking-tight text-black dark:text-white">Trending Now</h2>
                <TrendingSlider tracks={tracks} />
              </div>

              {/* Chart 1: Trending Songs */}
              <TopTenCharts title={playlist.title} tracks={playlist.playlist} />

              {/* Upcoming Events */}
              <div className="flex flex-col h-65 w-full items-start">
                <EventsSlider events={events} />
              </div>

              {/* Chart 2: Top Albums */}
              <div className="px-2 w-full h-full space-y-4">
                <div className="flex w-full items-center space-x-1">
                  <LiaRecordVinylSolid size={25} className="fill-black dark:fill-white" />
                  <h2 className="text-xl font-thin tracking-tight text-black dark:text-white">Top Albums</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {albums.map((album, index) => (
                    <div
                      key={index}
                      className=" shadow-[#222] shadow-4 dark:shadow-1 dark:bg-[#0f0f0fce] bg-[#fff]/30  p-1 rounded-2xl hover:bg-gray-700 text-center"
                    >
                      <div className="w-full h-30 rounded-2xl overflow-hidden">
                        <img
                          src={album.albumArt}
                          alt="Album Art"
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <h3 className="text-black dark:text-white font-thin mt-2">{album.name}</h3>
                      <p className="text-[#222] dark:text-gray-300 text-sm">{album.artist}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Podcasts */}
              <div className="flex flex-col h-70  w-full items-start">
                <PodcastSlider channels={channels as channelDetailsProps[]} />
              </div>

              {/* Chart 3: Popular Artists */}
              <div className="px-2 pb-20 w-full h-full space-y-2">
                <div className="flex w-full items-center space-x-2">
                  <BsPeople size={20} className="fill-black dark:fill-white" />
                  <h2 className="text-xl font-thin tracking-tight text-black dark:text-white">Featured Artists</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {artists.map((artist, index) => (
                    <div
                      key={index}
                      className="  p-4 rounded-2xl hover:bg-gray-700 text-center" //dark:shadow-[#635b5b] shadow-[#222]  shadow-1
                    >

                      <div className="w-30 3-40 mx-auto rounded-full overflow-hidden">
                        <img
                          src={artist.albumArt}
                          alt="Artist"
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <h3 className="text-lg font-medium text-white mt-2">{artist.name}</h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>


          </div>

          <div className="hidden lg:block">
            {/* <RightSideBar /> */}
          </div>
        </div>
      }
    </>
  );
}
