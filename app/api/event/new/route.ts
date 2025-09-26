import dbConnect from "@/lib/db";
import { join } from "path";
import { writeFile } from "fs/promises";
import { NextResponse } from "next/server";
import Event from "@/models/Event";

export async function POST(req: Request) {
  // Add a new event
  await dbConnect();
  try {
    const data = await req.formData();

    const name = data.get("name") as unknown as string;
    const venue = data.get("venue") as unknown as string;
    const time = data.get("time") as unknown as string;
    const date = data.get("date") as unknown as string;
    const lat = data.get("lat") as unknown as string;
    const long = data.get("long") as unknown as string;
    const details = data.get("details") as unknown as string;
    const image = data.get("image") as unknown as File;
    const video = data.get("video") as unknown as File;

    const uploadFile = async (file: File) => {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const pathToPublic = join(process.cwd(), "public", "uploads", "events");
      const path = join(pathToPublic, file.name);
      await writeFile(path, buffer as unknown as Uint8Array<ArrayBufferLike>);
    };

    if (image && image.name) {
      await uploadFile(image);
    }
    if (video && video.name) {
      await uploadFile(video);
    }

    const newEvent = new Event({
      name,
      venue,
      time,
      date,
      coordinates: [lat, long],
      details,
      thumbnail: image ? image.name : "",
      video: video ? video.name : "",
    });

    const event = await newEvent.save();
    console.log("New Event Object => ", event);

    if (!event) {
      return NextResponse.json({
        status: true,
        message: `The event wasnt saved!`,
      });
    }
    return NextResponse.json(
      {
        status: true,
        message: `The event was successfully saved!`,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        status: false,
        message: error.message,
      },
      { status: 400 }
    );
  }
}
