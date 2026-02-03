import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function listAllUsers() {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                name: true,
                credits: true,
                isVerified: true,
            }
        })

        console.log('=== All Users in Database ===')
        console.log(`Total users: ${users.length}`)
        users.forEach((user, index) => {
            console.log(`\n${index + 1}. ${user.name} (${user.email})`)
            console.log(`   Credits: ${user.credits}`)
            console.log(`   Verified: ${user.isVerified}`)
        })
    } catch (error) {
        console.error('❌ Error listing users:', error)
    } finally {
        await prisma.$disconnect()
    }
}

listAllUsers()
