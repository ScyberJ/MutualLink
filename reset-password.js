
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function resetPassword() {
    const email = 'mshovaleka@gmail.com';
    const newPassword = 'Password123!';
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    const updatedUser = await prisma.user.update({
        where: { email: email },
        data: { password: hashedPassword },
    });

    console.log(`✅ Password for ${email} has been reset to: ${newPassword}`);
}

resetPassword()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
