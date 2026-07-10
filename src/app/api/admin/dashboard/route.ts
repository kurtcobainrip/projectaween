import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const totalBookings = await prisma.booking.count();
        const paidBookings = await prisma.booking.count({ where: { status: "PAID" } });

        const revenue = await prisma.payment.aggregate({
            where: { status: "PAID" },
            _sum: { amount: true },
        });

        const recentBookings = await prisma.booking.findMany({
            take: 10,
            orderBy: { createdAt: "desc" },
            include: {
                service: true,
                payments: true,
            }
        });

        return NextResponse.json({
            stats: {
                totalBookings,
                paidBookings,
                totalRevenue: revenue._sum.amount || 0,
                activeClients: await prisma.booking.groupBy({ by: ['guestPhone'] }).then(res => res.length),
            },
            recentBookings
        });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to fetch dashboard data" }, { status: 500 });
    }
}
