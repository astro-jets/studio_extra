import dbConnect from "@/lib/db";
import { NextResponse } from "next/server";
import AlbumArt from "@/models/AlbumArt";

export async function GET(req: Request) {
  // Add a new track
  await dbConnect();
  try {
    const albumarts = await AlbumArt.find({}).sort({ createdAt: -1 });
    if (!albumarts) {
      return NextResponse.json(
        {
          message: `No albumarts found`,
        },
        { status: 404 }
      );
    }
    return NextResponse.json({ albumarts }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}
