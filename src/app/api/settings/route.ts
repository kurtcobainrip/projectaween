import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
    try {
        const settings = await prisma.businessSetting.findMany();
        const settingsMap = settings.reduce((acc: any, curr) => {
            acc[curr.key] = curr.value;
            return acc;
        }, {});

        return NextResponse.json(settingsMap);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { key, value } = body;

        const setting = await prisma.businessSetting.upsert({
            where: { key },
            update: { value: typeof value === 'string' ? value : JSON.stringify(value) },
            create: { key, value: typeof value === 'string' ? value : JSON.stringify(value) },
        });

        return NextResponse.json(setting);
    } catch (error) {
        return NextResponse.json({ error: "Failed to update setting" }, { status: 500 });
    }
}
