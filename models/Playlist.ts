// models/Playlist.ts
import mongoose from "mongoose";
import { Schema, model } from "mongoose";

const PlaylistSchema = new Schema(
  {
    title: { type: String, required: true },
    thumbnail: { type: String, required: true },
    playlist: [],
  },
  { timestamps: true }
);

const Playlist = mongoose.models.Playlist || model("Playlist", PlaylistSchema);

export default Playlist;
