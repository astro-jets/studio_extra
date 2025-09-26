// models/Song.ts
import mongoose from "mongoose";
import { Schema, model } from "mongoose";

const SongSchema = new Schema(
  {
    albumID: { type: String, default: null },
    audioUrl: { type: String, required: true },
    albumArtUrl: { type: String, required: true },
    title: { type: String, required: true },
    artist: { type: String, required: true },
    featuring: [String],
    producers: [String],
    videographers: [String],
    categories: [String],
    videoURL: { type: String, default: null },
  },
  { timestamps: true }
);

const Song = mongoose.models.Song || model("Song", SongSchema);

export default Song;
