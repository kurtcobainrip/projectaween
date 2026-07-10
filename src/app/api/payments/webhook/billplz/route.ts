import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyXSignature } from "@/lib/billplz";
import { NotificationService } from "@/lib/notifications";

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const data: any = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });

        const signature = data.x_signature;

        // 1. Verify Signature
        const isValid = verifyXSignature(data, signature);
        if (!isValid) {
            console.error("Invalid Billplz Webhook Signature");
            return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
        }

        // 2. Extract Info
        const billId = data.id;
        const paid = data.paid === "true";
        const amount = data.amount; // in cents

        // 3. Update Payment & Booking Status
        const payment = await prisma.payment.findUnique({
            where: { billplzId: billId },
            include: { booking: true }
        });

        if (!payment) {
            console.error("Payment record not found for bill:", billId);
            return NextResponse.json({ error: "Payment not found" }, { status: 404 });
        }

        if (paid) {
            await prisma.$transaction([
                prisma.payment.update({
                    where: { id: payment.id },
                    data: { status: "PAID" }
                }),
                prisma.booking.update({
                    where: { id: payment.bookingId },
                    data: { status: "PAID" }
                })
            ]);
            const updatedBooking = await prisma.booking.findUnique({
                where: { id: payment.bookingId },
                include: { service: true }
            });
            if (updatedBooking) {
                await NotificationService.sendAdminWhatsApp(updatedBooking);
            }
            console.log(`Booking ${payment.bookingId} marked as PAID via webhook`);
        } else {
            await prisma.payment.update({
                where: { id: payment.id },
                data: { status: "FAILED" }
            });
            console.log(`Payment failed for bill: ${billId}`);
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Webhook processing error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
