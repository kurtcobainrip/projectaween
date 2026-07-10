import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");

    if (code) {
        const promo = await prisma.promoCode.findUnique({
            where: { code, isActive: true },
        });
        if (!promo) return NextResponse.json({ error: "Invalid or expired code" }, { status: 404 });
        return NextResponse.json(promo);
    }

    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const promos = await prisma.promoCode.findMany();
    return NextResponse.json(promos);
}

export async function POST(req: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const promo = await prisma.promoCode.create({
            data: {
                code: body.code.toUpperCase(),
                discountType: body.discountType, // PERCENTAGE or FIXED
                value: parseFloat(body.value),
                minSpend: body.minSpend ? parseFloat(body.minSpend) : null,
                isActive: true,
            },
        });
        return NextResponse.json(promo);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create promo" }, { status: 500 });
    }
}
