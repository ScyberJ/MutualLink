
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function createDemoUser() {
    const email = 'demo@example.com';
    const password = 'Demo123!';
    const hashedPassword = await bcrypt.hash(password, 12);

    try {
        const user = await prisma.user.upsert({
            where: { email: email },
            update: { password: hashedPassword },
            create: {
                email: email,
                password: hashedPassword,
                name: 'Demo User',
                role: 'CUSTOMER'
            },
        });
        console.log(`✅ Demo User Ready: ${email} / ${password}`);
    } catch (e) {
        console.error("Error creating demo user:", e);
    }
}

createDemoUser()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
