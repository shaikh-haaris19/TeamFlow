import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import type { UploadApiResponse } from "cloudinary";

export async function POST(req: NextRequest) {

    try {

        const formData = await req.formData();

        const file = formData.get("workspaceImage");

        if (!(file instanceof File)) {
            return NextResponse.json(
                { success: false, message: "Image is required" },
                { status: 400 }
            );
        }

        // RESTRICT FILE SIZE TO 1MB
        if (file.size > 1 * 1024 * 1024) {
            return NextResponse.json(
                { success: false, message: "Image size should not exceed 1MB" },
                { status: 400 }
            );
        }

        // Convert File into Buffer
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Upload to Cloudinary
        const cloudinaryResponse = await new Promise<UploadApiResponse>((resolve, reject) => {

            cloudinary.uploader.upload_stream(
                {
                    resource_type: "image",
                    upload_preset: "ml_default",
                },
                (error, result) => {

                    if (error) {
                        reject(error);
                        return;
                    }

                    if (!result) {
                        reject(new Error("Cloudinary upload failed"));
                        return;
                    }

                    resolve(result);

                }
            ).end(buffer);

        });

        return NextResponse.json({
            success: true,
            imageUrl: cloudinaryResponse.secure_url,
        });

    } catch (error) {

        console.error("Cloudinary upload error:", JSON.stringify(error, Object.getOwnPropertyNames(error), 2));

        return NextResponse.json(
            { success: false, message: "Image upload failed" },
            { status: 500 }
        );

    }

}