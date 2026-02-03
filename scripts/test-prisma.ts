import { prisma } from '../src/lib/prisma'
import { hashPassword } from '../src/lib/hash'

async function testRegister() {
    const email = 'test_agent@example.com'
    const phone = '+900000000001'
    const password = 'password123'
    const name = 'Test Agent'

    try {
        console.log('--- Step 1: Check existing ---')
        const existing = await prisma.user.findFirst({
            where: { OR: [{ email }, { phone }] }
        })
        console.log('Existing:', existing)

        console.log('\n--- Step 2: Create user ---')
        const hashedPassword = await hashPassword(password)
        const user = await prisma.user.create({
            data: {
                email,
                phone,
                name,
                password: hashedPassword,
                credits: 5,
                isVerified: false
            }
        })
        console.log('User created:', user.id)

        console.log('\n--- Step 3: List all ---')
        const all = await prisma.user.findMany()
        console.log('Total users after creation:', all.length)

        console.log('\n--- Step 4: Cleanup ---')
        await prisma.user.delete({ where: { id: user.id } })
        console.log('Cleanup done.')

    } catch (e) {
        console.error('Test failed:', e)
    } finally {
        await prisma.$disconnect()
    }
}

testRegister()
