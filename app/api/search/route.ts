import dbConnect from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  // Add a new track
  await dbConnect();
  try {
    return NextResponse.json(
      {
        status: true,
        message: `The track was successfully saved!`,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        status: true,
        message: "Mbola" + error.message,
      },
      { status: 400 }
    );
  }
}
