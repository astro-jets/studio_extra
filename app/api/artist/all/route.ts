import dbConnect from "@/lib/db";
import { NextResponse } from "next/server";
import Artist from "@/models/Artist";

export async function GET(req: Request) {
  // Add a new artist
  await dbConnect();
  try {
    const artists = await Artist.find({}).sort({ createdAt: -1 });
    if (!artists) {
      return NextResponse.json(
        {
          message: `No artists found`,
        },
        { status: 404 }
      );
    }
    return NextResponse.json({ artists }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}
