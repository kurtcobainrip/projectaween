import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { format, addMinutes, parse, isAfter, isBefore, startOfDay, endOfDay } from "date-fns";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const dateStr = searchParams.get("date");
    if (!dateStr) return NextResponse.json({ error: "Date required" }, { status: 400 });

    try {
        const targetDate = new Date(dateStr);
        const dayName = format(targetDate, "eeee").toLowerCase();

        // 1. Get business settings
        const settings = await prisma.businessSetting.findMany();
        const settingsMap = settings.reduce((acc: any, curr) => {
            acc[curr.key] = curr.value;
            return acc;
        }, {});

        const workingHours = JSON.parse(settingsMap.working_hours || "{}");
        const bufferTime = parseInt(settingsMap.buffer_time || "15");
        const bookingCutoff = parseInt(settingsMap.booking_cutoff || "3");

        const daySchedule = workingHours[dayName];
        if (!daySchedule || daySchedule.closed) {
            return NextResponse.json({ slots: [] });
        }

        // 2. Generate potential slots
        let potentialSlots: string[] = [];

        if (daySchedule.useSpecificSlots && daySchedule.slots && daySchedule.slots.length > 0) {
            potentialSlots = daySchedule.slots;
        } else {
            let current = parse(daySchedule.open || "10:00", "HH:mm", targetDate);
            const end = parse(daySchedule.close || "20:00", "HH:mm", targetDate);
            while (isBefore(current, end)) {
                potentialSlots.push(format(current, "HH:mm"));
                current = addMinutes(current, 60);
            }
        }

        // 3. Filter slots
        const slots = [];
        const now = new Date();
        const cutoffTime = addMinutes(now, bookingCutoff * 60);

        // 4. Get existing bookings for this date
        const existingBookings = await prisma.booking.findMany({
            where: {
                date: {
                    gte: startOfDay(targetDate),
                    lte: endOfDay(targetDate),
                },
                status: { in: ["PAID", "PENDING"] },
            },
        });

        for (const timeStr of potentialSlots) {
            const slotTime = parse(timeStr, "HH:mm", targetDate);

            // Check if slot is in the past or within cutoff
            const isPast = isBefore(slotTime, cutoffTime) && isSameDay(targetDate, now);

            // Check if slot is taken
            const isTaken = existingBookings.some(b => b.startTime === timeStr);

            if (!isPast && !isTaken) {
                slots.push(timeStr);
            }
        }

        return NextResponse.json({ slots });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to fetch slots" }, { status: 500 });
    }
}

function isSameDay(d1: Date, d2: Date) {
    return d1.getFullYear() === d2.getFullYear() &&
        d1.getMonth() === d2.getMonth() &&
        d1.getDate() === d2.getDate();
}
