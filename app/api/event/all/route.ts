import dbConnect from "@/lib/db";
import { NextResponse } from "next/server";
import Event from "@/models/Event";

export async function GET(req: Request) {
  // Add a new event
  await dbConnect();
  try {
    const events = await Event.find({}).sort({ createdAt: -1 });
    if (!events) {
      return NextResponse.json(
        {
          message: `No events found`,
        },
        { status: 404 }
      );
    }
    return NextResponse.json({ events }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}
