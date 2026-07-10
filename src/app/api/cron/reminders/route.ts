import { NextRequest, NextResponse } from "next/server";
import { NotificationService } from "@/lib/notifications";

export async function GET(req: NextRequest) {
    // 1. Security Check
    // If running on Vercel, it automatically adds a specific header
    const isVercelCron = req.headers.get('x-vercel-cron') === '1';

    // Fallback secret for manual or other cron triggers
    const authHeader = req.headers.get('authorization');
    const isAuthorized = authHeader === `Bearer ${process.env.CRON_SECRET}`;

    // Allow if it's a Vercel Cron OR if the secret matches OR if we are in local dev without secret
    const skipAuth = process.env.NODE_ENV === 'development' && !process.env.CRON_SECRET;

    if (!isVercelCron && !isAuthorized && !skipAuth) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const sentCount = await NotificationService.processReminders();
        return NextResponse.json({
            success: true,
            message: `Processed ${sentCount} reminders`,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error("Reminder cron error:", error);
        return NextResponse.json({ error: "Failed to process reminders" }, { status: 500 });
    }
}
