"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting simple database seed for user profiles...');
    // Create default user profiles
    console.log('👑 Creating default user profiles...');
    const defaultUsers = [
        {
            email: 'admin@yourskopje.com',
            username: 'admin',
            password: 'admin123',
            firstName: 'Admin',
            lastName: 'User',
            role: 'ADMIN'
        },
        {
            email: 'owner@yourskopje.com',
            username: 'owner',
            password: 'ownerpassword123',
            firstName: 'Venue',
            lastName: 'Owner',
            role: 'VENUE_OWNER'
        },
        {
            email: 'writer@yourskopje.com',
            username: 'writer',
            password: 'writerpassword123',
            firstName: 'Content',
            lastName: 'Writer',
            role: 'WRITER'
        },
        {
            email: 'user@yourskopje.com',
            username: 'user',
            password: 'userpassword123',
            firstName: 'Regular',
            lastName: 'User',
            role: 'USER'
        }
    ];
    const createdUsers = [];
    for (const userData of defaultUsers) {
        const salt = await bcryptjs_1.default.genSalt(10);
        const hashedPassword = await bcryptjs_1.default.hash(userData.password, salt);
        const user = await prisma.user.upsert({
            where: { email: userData.email },
            update: {},
            create: {
                email: userData.email,
                username: userData.username,
                password: hashedPassword,
                firstName: userData.firstName,
                lastName: userData.lastName,
                role: userData.role,
                isEmailVerified: true
            }
        });
        createdUsers.push(user);
        console.log(`✅ ${userData.role} user created: ${user.email} (ID: ${user.id})`);
    }
    console.log('🎉 Simple seed completed successfully!');
    console.log(`   Users created: ${createdUsers.length}`);
}
main()
    .catch((e) => {
    console.error('❌ Simple seed failed:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
