import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function resetCredits() {
    try {
        const result = await prisma.user.update({
            where: { email: 'umutkorucuu@gmail.com' },
            data: { credits: 5 },
        })

        console.log('✅ Credits reset successfully!')
        console.log(`User: ${result.name} (${result.email})`)
        console.log(`New credits: ${result.credits}`)
    } catch (error) {
        console.error('❌ Error resetting credits:', error)
    } finally {
        await prisma.$disconnect()
    }
}

resetCredits()
