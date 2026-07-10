import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { addMinutes, isBefore, parse } from "date-fns";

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
                    service: { name: "Classic Set", duration: 60 }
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

export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ bookingId: string }> }
) {
    try {
        const { bookingId } = await params;
        const { date, startTime } = await req.json();

        const booking = await prisma.booking.findUnique({
            where: { bookingId },
            include: { service: true }
        });

        if (!booking) {
            return NextResponse.json({ error: "Booking not found" }, { status: 404 });
        }

        // 1. Get settings for rescheduling cutoff
        const settings = await prisma.businessSetting.findMany();
        const settingsMap = settings.reduce((acc: any, curr) => {
            acc[curr.key] = curr.value;
            return acc;
        }, {});

        const rescheduleCutoff = parseInt(settingsMap.reschedule_cutoff || "24");

        // 2. Check if current time is before cutoff
        const appointmentDate = new Date(booking.date);
        const [hours, minutes] = booking.startTime.split(":").map(Number);
        appointmentDate.setHours(hours, minutes, 0, 0);

        const now = new Date();
        const cutoffTime = addMinutes(now, rescheduleCutoff * 60);

        if (isBefore(appointmentDate, cutoffTime)) {
            return NextResponse.json({
                error: `Rescheduling is only allowed up to ${rescheduleCutoff} hours before the appointment.`
            }, { status: 400 });
        }

        // 3. Update booking
        // We'll need to calculate endTime based on the same service duration
        const newStartDate = new Date(date);
        const [newH, newM] = startTime.split(":").map(Number);
        const startDateTime = new Date(newStartDate);
        startDateTime.setHours(newH, newM, 0, 0);

        const endDateTime = addMinutes(startDateTime, booking.service.duration);
        const endTimeStr = `${endDateTime.getHours().toString().padStart(2, '0')}:${endDateTime.getMinutes().toString().padStart(2, '0')}`;

        const updatedBooking = await prisma.booking.update({
            where: { bookingId },
            data: {
                date: newStartDate,
                startTime,
                endTime: endTimeStr
            }
        });

        return NextResponse.json(updatedBooking);
    } catch (error) {
        console.error("Reschedule error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
