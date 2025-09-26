import dbConnect from "@/lib/db";
import Event from "@/models/Event";
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";

export async function DELETE(req: Request, res: Response) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    console.log("Here is the ID => ", id);

    if (!id) {
      // Handle the case where id is missing or null
      return NextResponse.json({ error: "Missing Event ID" });
    }

    // Fetch the data
    const results = await Event.findOneAndDelete({ _id: id });

    // Return the error if one is found
    if (!results) {
      return NextResponse.json({
        status: true,
        message: `The event wasnt deleted!`,
      });
    }
    // Handle image/video delete here
    return NextResponse.json(
      {
        status: true,
        message: `The event was successfully deleted!`,
      },
      { status: 200 }
    );
  } catch (e) {
    console.log("Failed to fetch Data => ", e);
    return NextResponse.json({ error: "Failed to fetch data" + e });
  }
}
