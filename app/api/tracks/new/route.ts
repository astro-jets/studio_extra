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
        console.log("Form Data => ", data)
        const title = data.get("title") as unknown as string;
        const artist = data.get("artist") as unknown as string;
        const featuring = data.get("featuring") as unknown as string;
        const producers = data.get("producers") as unknown as string;
        const videographers = data.get("videographers") as unknown as string;
        const categories = data.get("categories") as unknown as string;
        const videoUrl = data.get("videoUrl") as unknown as string;
        const albumID = data.get("albumID") as unknown as string;
        const albumArtUrl = data.get("albumArtUrl") as unknown as string;
        const file = data.get("audioFile") as unknown as File;

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const pathToPublic = join(process.cwd(), "public", "uploads", "audios");
        const songName = `${artist} - ${title}${featuring ? ` ft ${featuring}.mp3` : '.mp3'}`
        const path = join(pathToPublic, songName);

        await writeFile(path, buffer as unknown as Uint8Array<ArrayBufferLike>);

        const newSong = new Song({
            title, artist, featuring,
            albumArtUrl, audioUrl: songName,
            producers, videographers,
            categories, videoUrl, albumID
        });

        console.log("New Song Object => ", newSong)

        const track = await newSong.save();

        if (!track) {
            return NextResponse.json({
                status: true,
                message: `The track wasnt saved!`,
            });
        }
        return NextResponse.json(
            {
                status: true,
                message: `The track was successfully saved!`,
            },
            { status: 200 }
        );
    }
    catch (error: any) {
        return NextResponse.json(
            {
                status: true,
                message: "Mbola" + error.message,
            },
            { status: 400 }
        );
    }
}
