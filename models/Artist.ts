// models/Artist.ts
import mongoose from "mongoose";
import { Schema, model } from "mongoose";
import { unique } from "next/dist/build/utils";

const ArtistSchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    bio: { type: String },
    path: { type: String, required: true },
  },
  { timestamps: true }
);

const Artist = mongoose.models.Artist || model("Artist", ArtistSchema);

export default Artist;
