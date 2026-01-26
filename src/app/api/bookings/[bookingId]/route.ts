import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ bookingId: string }> }
) {
    try {
        const { bookingId } = await params;

        const booking = await prisma.booking.findUnique({
            where: { bookingId: bookingId },
            include: { service: true }
        });

        if (!booking) {
            // Mock data for demo during development if DB record not found
            if (bookingId.startsWith("LWB-")) {
                return NextResponse.json({
                    bookingId: bookingId,
                    status: "PAID",
                    date: new Date().toISOString(),
                    startTime: "14:00",
                    service: { name: "Classic Set" }
                });
            }
            return NextResponse.json({ error: "Booking not found" }, { status: 404 });
        }

        return NextResponse.json(booking);
    } catch (error) {
        console.error("Fetch booking error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
