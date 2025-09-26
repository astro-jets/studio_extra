import dbConnect from "@/lib/db";
import Playlist from "@/models/Playlist";
import { NextResponse } from "next/server";
import { join } from "path";
import { writeFile } from "fs/promises";
export async function POST(req: Request) {
  try {
    // await dbConnect();
    const data = await req.formData();
    const file = data.get("file") as unknown as File;
    const title = data.get("title") as unknown as string;
    const playlist = data.get("playlist") as unknown as any;

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const pathToPublic = join(process.cwd(), "public", "uploads", "thumbnails");
    const path = join(pathToPublic, file.name);
    await writeFile(path, buffer as unknown as Uint8Array<ArrayBufferLike>);

    console.log(`Open ${path} to view image`);

    const newPlaylist = new Playlist({
      title,
      playlist: JSON.parse(playlist),
      thumbnail: file.name,
    });

    const playlistSaveReq = await newPlaylist.save();

    if (!playlistSaveReq) {
      return NextResponse.json(
        {
          status: false,
          message: `Failed save the playlist`,
        },
        { status: 500 }
      );
    }
    return NextResponse.json(
      {
        status: true,
        message: `Playlist ${Playlist.name} was successfully saved!`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log("Zakanika => ", error);
    return NextResponse.json({
      status: false,
      message: "Error creating Playlist",
    });
  }
}
