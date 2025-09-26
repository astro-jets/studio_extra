import dbConnect from "@/lib/db";
import { NextResponse } from "next/server";
import Artist from "@/models/Artist";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  // Add a new artist
  await dbConnect();
  try {
    const artist = await Artist.findById(id);
    if (!artist) {
      return NextResponse.json(
        {
          message: `No artist found`,
        },
        { status: 404 }
      );
    }
    return NextResponse.json({ artist }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}
