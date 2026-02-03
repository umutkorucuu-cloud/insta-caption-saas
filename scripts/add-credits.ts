import { prisma } from '../src/lib/prisma'

async function addCredits() {
    const email = 'umutkorucuu@gmail.com'
    const amount = 100

    try {
        const user = await prisma.user.update({
            where: { email },
            data: {
                credits: {
                    increment: amount
                }
            }
        })
        console.log(`✅ Success! Added ${amount} credits to ${email}.`)
        console.log(`New Balance: ${user.credits}`)
    } catch (e) {
        console.error('Failed to add credits:', e)
    } finally {
        await prisma.$disconnect()
    }
}

addCredits()
