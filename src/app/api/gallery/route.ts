import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { writeFile, mkdir, unlink } from "fs/promises";
import { join } from "path";

export async function GET() {
    try {
        const images = await prisma.galleryImage.findMany({
            where: { isActive: true },
            orderBy: { order: "asc" },
        });
        return NextResponse.json(images);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch gallery" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;
        const caption = formData.get("caption") as string;
        const category = formData.get("category") as string;
        const order = formData.get("order") as string;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Ensure directory exists
        const uploadDir = join(process.cwd(), "public", "gallery", "uploads");
        await mkdir(uploadDir, { recursive: true });

        // Generate unique filename
        const filename = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
        const path = join(uploadDir, filename);

        await writeFile(path, buffer);
        const imageUrl = `/gallery/uploads/${filename}`;

        const image = await prisma.galleryImage.create({
            data: {
                url: imageUrl,
                caption: caption || null,
                category: category || "General",
                order: order ? parseInt(order) : 0
            },
        });

        return NextResponse.json(image);
    } catch (error) {
        console.error("Upload error:", error);
        return NextResponse.json({ error: "Failed to add image" }, { status: 500 });
    }
}

export async function PATCH(req: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { id, ...data } = body;

        const image = await prisma.galleryImage.update({
            where: { id },
            data,
        });

        return NextResponse.json(image);
    } catch (error) {
        return NextResponse.json({ error: "Failed to update image" }, { status: 500 });
    }
}



export async function DELETE(req: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");
        if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

        // Get the image info to find the file path
        const image = await prisma.galleryImage.findUnique({ where: { id } });

        if (image && image.url.startsWith("/gallery/uploads/")) {
            const filePath = join(process.cwd(), "public", image.url);
            try {
                await unlink(filePath);
            } catch (err) {
                console.error("Failed to delete file:", err);
            }
        }

        await prisma.galleryImage.delete({ where: { id } });
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Delete error:", error);
        return NextResponse.json({ error: "Failed to delete image" }, { status: 500 });
    }
}
