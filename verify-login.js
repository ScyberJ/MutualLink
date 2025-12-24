
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function verifyLogin(email, password) {
    console.log(`Testing login for: ${email}`);

    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (!user) {
        console.log("❌ User not found in database!");
        return;
    }

    console.log("Found user:", user.email, user.role);
    console.log("Stored Hash:", user.password);

    const isValid = await bcrypt.compare(password, user.password);

    if (isValid) {
        console.log("✅ SUCCESS: Password matches!");
    } else {
        console.log("❌ FAILED: Password validation failed.");
    }
}

async function main() {
    await verifyLogin('demo@example.com', 'Demo123!');
    await verifyLogin('mshovaleka@gmail.com', 'Password123!');
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
