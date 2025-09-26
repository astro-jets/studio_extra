// models/AlbumArt.ts
import mongoose from "mongoose";
import { Schema, model } from "mongoose";

const AlbumArtSchema = new Schema(
  {
    name: { type: String, required: true },
    path: { type: String, required: true },
  },
  { timestamps: true }
);

const AlbumArt = mongoose.models.AlbumArt || model("AlbumArt", AlbumArtSchema);

export default AlbumArt;
