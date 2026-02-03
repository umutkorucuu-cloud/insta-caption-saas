import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function debugUser() {
    const email = process.argv[2]

    if (!email) {
        console.log('Usage: npx tsx scripts/debug-user.ts <email>')
        process.exit(1)
    }

    try {
        const user = await prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                email: true,
                name: true,
                phone: true,
                credits: true,
                isVerified: true,
                createdAt: true,
            }
        })

        const token = await prisma.verificationToken.findFirst({
            where: { identifier: email },
            select: {
                id: true,
                identifier: true,
                code: true,
                expires: true,
            }
        })

        console.log('\n========== USER DEBUG ==========')
        if (user) {
            console.log('✅ User found:')
            console.log(JSON.stringify(user, null, 2))
        } else {
            console.log('❌ User NOT found!')
        }

        console.log('\n========== TOKEN DEBUG ==========')
        if (token) {
            console.log('✅ Token found:')
            console.log(JSON.stringify(token, null, 2))
            console.log('\n🔐 VERIFICATION CODE:', token.code)
            console.log('⏰ Expires:', token.expires)
            console.log('⏰ Expired?:', token.expires < new Date() ? 'YES ❌' : 'NO ✅')
        } else {
            console.log('❌ Token NOT found!')
        }
        console.log('================================\n')

    } catch (error) {
        console.error('Error:', error)
    } finally {
        await prisma.$disconnect()
    }
}

debugUser()
