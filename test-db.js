const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        const count = await prisma.user.count();
        console.log(`Successfully connected. User count: ${count}`);

        // Cleanup to avoid unique constraint if re-run
        await prisma.user.deleteMany({ where: { email: 'test@example.com' } });

        const user = await prisma.user.create({
            data: {
                email: 'test@example.com',
                password: 'hashedpassword',
                name: 'Test User',
                role: 'CUSTOMER'
            }
        });
        console.log('Successfully created user:', user.email);
    } catch (e) {
        console.error('DB Error:', e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
