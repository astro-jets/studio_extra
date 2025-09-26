import dbConnect from "@/lib/db";
import { join } from "path";
import { writeFile } from "fs/promises";
import { NextResponse } from "next/server";
import Song from "@/models/Song";

export async function POST(req: Request) {
  // Add a new track
  await dbConnect();
  try {
    const data = await req.formData();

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
