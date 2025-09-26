// models/Event.ts
import mongoose from "mongoose";
import { Schema, model } from "mongoose";

const EventSchema = new Schema(
  {
    name: { type: String, default: null },
    tickets: [{ name: String, price: Number, quantity: Number }],
    date: { type: String, required: true },
    time: { type: String, required: true },
    venue: { type: String, required: true },
    details: { type: String, required: true },
    coordinates: [String],
    thumbnail: { type: String },
    video: { type: String },
  },
  { timestamps: true }
);

const Event = mongoose.models.Event || model("Event", EventSchema);

export default Event;
