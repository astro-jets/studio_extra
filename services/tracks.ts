"use server";

import { axiosInstance } from "@/services/instance";
import { Track } from "@/types/Track";

export const fetchTracks = async () => {
  try {
    const res = await axiosInstance.get("/tracks/all");
    return res.data.tracks;
  } catch (e) {
    console.log(e);
  }
};

export const fetchAlbumArts = async () => {
  try {
    const res = await axiosInstance.get("/albumart/all");
    return res.data.albumarts;
  } catch (e) {
    console.log(e);
  }
};

export const createTrack = async (track: Track) => {
  const response = await axiosInstance.post("/tracks/new", track);
  return response.data;
};

export const fetchArtist = async (id: string) => {
  try {
    const res = await axiosInstance.get(`/artist/one/?id=${id}`);
    return res.data.artist;
  } catch (e) {
    console.log(e);
  }
};

export const fetchArtists = async () => {
  try {
    const res = await axiosInstance.get("/artist/all");
    return res.data.artists;
  } catch (e) {
    console.log(e);
  }
};
