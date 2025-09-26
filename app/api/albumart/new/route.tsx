import dbConnect from "@/lib/db";
import AlbumArt from "@/models/AlbumArt";
import { NextResponse } from "next/server";
import { join } from "path";
import { writeFile } from "fs/promises";
export async function POST(req: Request) {
    try {
        await dbConnect();
        const data = await req.formData();
        const file = data.get("file") as unknown as File;
        const name = data.get("name") as unknown as string;

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const pathToPublic = join(process.cwd(), "public", "uploads", "albumart");
        const path = join(pathToPublic, file.name);
        await writeFile(path, buffer as unknown as Uint8Array<ArrayBufferLike>);

        console.log(`Open ${path} to view image`);

        const newAlbumArt = new AlbumArt({
            name,
            path: file.name,
        });

        const asset = await newAlbumArt.save();
        if (asset) {
            const updateResult = await asset.save();

            if (!updateResult) {
                return NextResponse.json(
                    {
                        status: false,
                        message: `Failed save the asset`,
                    },
                    { status: 500 }
                );
            }
            return NextResponse.json(
                {
                    status: true,
                    message: `AlbumArt ${AlbumArt.name} was successfully saved!`,
                },
                { status: 201 }
            );
        }
    } catch (error) {
        console.log("Zakanika => ", error);
        return NextResponse.json({
            status: false,
            message: "Error creating AlbumArt",
        });
    }
}
