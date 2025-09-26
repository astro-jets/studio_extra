import dbConnect from "@/lib/db";
import { NextResponse } from "next/server";
import Playlist from "@/models/Playlist";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  await dbConnect();
  try {
    const playlist = await Playlist.findOne({ name: id });
    if (!playlist) {
      return NextResponse.json(
        {
          message: `No playlist found`,
        },
        { status: 404 }
      );
    }
    return NextResponse.json({ playlist }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}
