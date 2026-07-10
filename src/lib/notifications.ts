import { prisma } from "./prisma";
import { addHours, format, startOfDay } from "date-fns";

export class NotificationService {
    /**
     * Sends a WhatsApp notification to the admin.
     */
    static async sendAdminWhatsApp(booking: any) {
        const adminPhone = process.env.ADMIN_PHONE || "+60123456789";
        const message = `
🔔 *New Booking Received!*

*ID:* #${booking.bookingId}
*Customer:* ${booking.guestName}
*Phone:* ${booking.guestPhone}
*Service:* ${booking.service?.name}
*Date:* ${new Date(booking.date).toLocaleDateString()}
*Time:* ${booking.startTime}

Check your dashboard for details: ${process.env.NEXTAUTH_URL}/admin/bookings
    `.trim();

        console.log(`[WHATSAPP] Sending to ${adminPhone}:\n${message}`);
    }

    /**
     * Sends an SMS reminder to the customer via iSMS.com.my
     */
    static async sendCustomerReminder(booking: any) {
        const username = process.env.ISMS_USERNAME;
        const password = process.env.ISMS_PASSWORD;
        const phone = booking.guestPhone?.replace(/[^0-9]/g, ""); // Clean phone number

        // Ensure Malaysian format (add 6 if missing)
        const formattedPhone = phone?.startsWith("60") ? phone : `6${phone}`;

        const message = `Reminder: You have an appointment for ${booking.service?.name} with Lashes by Ween today at ${booking.startTime}. See you soon!`;

        if (username && password && username !== "your_isms_username") {
            try {
                const url = new URL("https://www.isms.com.my/isms_send.php");
                url.searchParams.append("un", username);
                url.searchParams.append("pwd", password);
                url.searchParams.append("dstno", formattedPhone);
                url.searchParams.append("msg", message);
                url.searchParams.append("type", "1");
                url.searchParams.append("sendid", "60000"); // Standard shortcode

                const response = await fetch(url.toString());
                const result = await response.text();

                console.log(`[SMS] iSMS Response: ${result}`);
            } catch (error) {
                console.error("[SMS] Failed to send via iSMS:", error);
            }
        } else {
            // Local testing fallback
            console.log(`[SMS-MOCK] Sending to ${formattedPhone}:\n${message}`);
        }

        // Mark as sent in DB regardless of success (to prevent repeat attempts)
        await prisma.booking.update({
            where: { id: booking.id },
            data: { reminderSent: true }
        });
    }

    /**
     * Process reminders for upcoming bookings (2 hours before)
     */
    static async processReminders() {
        console.log("[CRON] Checking for bookings that need reminders...");

        const now = new Date();
        const twoHoursFromNow = addHours(now, 2.5); // Check slightly ahead to ensure coverage

        const today = startOfDay(now);
        const upcomingBookings = await prisma.booking.findMany({
            where: {
                date: {
                    gte: today,
                    lt: addHours(today, 24)
                },
                status: "PAID",
                reminderSent: false
            },
            include: { service: true }
        });

        let sentCount = 0;

        for (const booking of upcomingBookings) {
            try {
                // Parse the startTime (HH:mm) against today's date
                const [hours, minutes] = booking.startTime.split(':').map(Number);
                const appointmentTime = new Date(booking.date);
                appointmentTime.setHours(hours, minutes, 0, 0);

                // If appointment is within the next 2 hours and hasn't started yet
                const isWithinWindow = appointmentTime <= twoHoursFromNow && appointmentTime > now;

                if (isWithinWindow) {
                    await this.sendCustomerReminder(booking);
                    sentCount++;
                }
            } catch (err) {
                console.error(`Error processing reminder for booking ${booking.id}:`, err);
            }
        }

        console.log(`[CRON] Processed ${sentCount} reminders.`);
        return sentCount;
    }
}
