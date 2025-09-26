import dbConnect from "@/lib/db";
import { NextResponse } from "next/server";
import Event from "@/models/Event";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  // Add a new event
  await dbConnect();
  try {
    const event = await Event.findById(id);
    if (!event) {
      return NextResponse.json(
        {
          message: `No event found`,
        },
        { status: 404 }
      );
    }
    return NextResponse.json({ event }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}
