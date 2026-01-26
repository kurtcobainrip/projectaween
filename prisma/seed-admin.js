const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();

async function main() {
    const adminEmail = "admin@lashesbyween.com.my";
    const adminPassword = "password123"; // You should change this immediately
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    console.log("Seeding admin user...");

    await prisma.user.upsert({
        where: { email: adminEmail },
        update: {
            password: hashedPassword,
            role: "ADMIN"
        },
        create: {
            email: adminEmail,
            name: "Salon Admin",
            password: hashedPassword,
            role: "ADMIN",
        },
    });

    console.log("Seed successful!");
    console.log("Email: " + adminEmail);
    console.log("Password: " + adminPassword);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
