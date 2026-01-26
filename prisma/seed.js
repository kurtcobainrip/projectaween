const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
    const services = [
        { name: "Classic Set", description: "Natural 1:1 lash extensions", price: 120, duration: 90 },
        { name: "Hybrid Set", description: "Textured mix of classic and volume", price: 160, duration: 120 },
        { name: "Volume Set", description: "Dramatic and full hand-made fans", price: 200, duration: 150 },
        { name: "Wispy Style", description: "Trendy staggered lash heights", price: 180, duration: 120 },
        { name: "Refill (3 weeks)", description: "Maintain your look with a touch up", price: 80, duration: 60 },
        { name: "Removal", description: "Safe professional removal", price: 30, duration: 30 },
    ];

    console.log("Seeding services...");

    for (const s of services) {
        await prisma.service.create({
            data: s,
        });
    }

    console.log("Seeding complete!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
