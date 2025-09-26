"use server";
import { axiosInstance } from "@/app/api/tracks";
import { Track } from "@/types/Track";

export const fetchAllPlaylists = async () => {
  try {
    const res = await axiosInstance.get("/playlist/all");
    return res.data.playlists;
  } catch (e) {
    console.log(e);
  }
};

export const fetchSinglePlaylist = async (name: string) => {
  try {
    const res = await axiosInstance.get(`/playlist/one/?name=${name}`);
    return res.data.playlist;
  } catch (e) {
    console.log(e);
  }
};
