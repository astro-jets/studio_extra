import dbConnect from "@/lib/db";
import { NextResponse } from "next/server";
import Song from "@/models/Song";

export async function GET(req: Request) {
  // Add a new track
  await dbConnect();
  try {
    const tracks = await Song.find({}).sort({ createdAt: -1 });
    if (!tracks) {
      return NextResponse.json(
        {
          message: `No tracks found`,
        },
        { status: 404 }
      );
    }
    return NextResponse.json({ tracks }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}
