const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
    const settings = [
        {
            key: "working_hours", value: JSON.stringify({
                monday: { open: "10:00", close: "20:00", closed: false },
                tuesday: { open: "10:00", close: "20:00", closed: false },
                wednesday: { open: "10:00", close: "20:00", closed: false },
                thursday: { open: "10:00", close: "20:00", closed: false },
                friday: { open: "10:00", close: "20:00", closed: false },
                saturday: { open: "10:00", close: "18:00", closed: false },
                sunday: { open: "10:00", close: "18:00", closed: true },
            })
        },
        { key: "buffer_time", value: "15" }, // minutes
        { key: "booking_cutoff", value: "3" }, // hours
        { key: "policy_text", value: "I agree to the booking policy. Cancellations must be made 24 hours in advance. Deposits are non-refundable for no-shows." },
    ];

    console.log("Seeding business settings...");
    for (const s of settings) {
        await prisma.businessSetting.upsert({
            where: { key: s.key },
            update: {},
            create: s,
        });
    }
    console.log("Settings seeded!");
}

main().catch(e => {
    console.error(e);
    process.exit(1);
}).finally(() => prisma.$disconnect());
