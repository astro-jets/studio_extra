import dbConnect from "@/lib/db";
import { NextResponse } from "next/server";
import Playlist from "@/models/Playlist";

export async function GET(req: Request) {
  // Add a new playlist
  await dbConnect();
  try {
    const playlists = await Playlist.find({}).sort({ createdAt: -1 });
    if (!playlists) {
      return NextResponse.json(
        {
          message: `No playlists found`,
        },
        { status: 404 }
      );
    }
    return NextResponse.json({ playlists }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}
