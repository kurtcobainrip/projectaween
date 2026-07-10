import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("q") || "";
    const status = searchParams.get("status") || "ALL";

    try {
        const bookings = await prisma.booking.findMany({
            where: {
                AND: [
                    status !== "ALL" ? { status: status as any } : {},
                    search ? {
                        OR: [
                            { guestName: { contains: search } },
                            { guestPhone: { contains: search } },
                            { bookingId: { contains: search } },
                        ]
                    } : {}
                ]
            },
            include: {
                service: true,
            },
            orderBy: { date: "desc" }
        });

        return NextResponse.json(bookings);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
    }
}
