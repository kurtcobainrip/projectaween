import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createBill } from "@/lib/billplz";
import { format } from "date-fns";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { serviceId, date, time, customerInfo } = body;

        // 1. Fetch Service Details
        const service = await prisma.service.findUnique({
            where: { id: serviceId }
        });

        if (!service) {
            return NextResponse.json({ error: "Service not found" }, { status: 404 });
        }

        // 2. Generate Unique Booking ID
        const nanoId = Math.random().toString(36).substring(2, 7).toUpperCase();
        const humanId = `LWB-${nanoId}`;

        // 3. Create Booking in Transaction
        const booking = await prisma.booking.create({
            data: {
                bookingId: humanId,
                guestName: customerInfo.name,
                guestEmail: customerInfo.email,
                guestPhone: customerInfo.phone,
                notes: customerInfo.notes,
                serviceId: service.id,
                date: new Date(date),
                startTime: time,
                endTime: time, // Logic to add duration would go here
                status: "PENDING",
                totalAmount: service.price,
            }
        });

        // 4. Handle Payment (Bypass for testing if SKIP_PAYMENT is true)
        if (process.env.SKIP_PAYMENT === "true") {
            await prisma.$transaction([
                prisma.payment.create({
                    data: {
                        bookingId: booking.id,
                        amount: service.price,
                        status: "PAID",
                        method: "MOCK_PAYMENT"
                    }
                }),
                prisma.booking.update({
                    where: { id: booking.id },
                    data: { status: "PAID" }
                })
            ]);

            return NextResponse.json({
                checkoutUrl: `/confirmation?bookingId=${humanId}`,
                bookingId: humanId,
                message: "Payment skipped for testing"
            });
        }

        // 4. Create Bill on Billplz
        const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://lashesbyween.com.my";
        const bill = await createBill({
            email: customerInfo.email,
            name: customerInfo.name,
            amount: Number(service.price),
            description: `Lashes by Ween - ${service.name} (${humanId})`,
            callback_url: `${appUrl}/api/payments/webhook/billplz`,
            redirect_url: `${appUrl}/confirmation?bookingId=${humanId}`,
            mobile: customerInfo.phone
        });

        // 5. Save Payment Record
        await prisma.payment.create({
            data: {
                bookingId: booking.id,
                billplzId: bill.id,
                amount: service.price,
                status: "PENDING",
                checkoutUrl: bill.url
            }
        });

        return NextResponse.json({ checkoutUrl: bill.url, bookingId: humanId });
    } catch (error) {
        console.error("Booking submission error:", error);
        return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
    }
}
