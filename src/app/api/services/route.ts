import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const services = await prisma.service.findMany({
            where: { isActive: true },
            orderBy: { price: "asc" },
        });

        // Fallback mock data if DB is empty for demo/dev
        if (services.length === 0) {
            return NextResponse.json([
                { id: "1", name: "Classic Set", description: "Natural 1:1 lash extensions", price: 120, duration: 90 },
                { id: "2", name: "Hybrid Set", description: "Textured mix of classic and volume", price: 160, duration: 120 },
                { id: "3", name: "Volume Set", description: "Dramatic and full hand-made fans", price: 200, duration: 150 },
                { id: "4", name: "Wispy Style", description: "Trendy staggered lash heights", price: 180, duration: 120 },
                { id: "5", name: "Refill (3 weeks)", description: "Maintain your look with a touch up", price: 80, duration: 60 },
                { id: "6", name: "Removal", description: "Safe professional removal", price: 30, duration: 30 },
            ]);
        }

        return NextResponse.json(services);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
    }
}
