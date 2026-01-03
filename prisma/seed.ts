import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs' // assuming bcryptjs or we use simple hash for demo? Recommendation was bcrypt.
// Note: I need to install bcryptjs or similar. 

const prisma = new PrismaClient()

async function main() {
    const password = await hash('password123', 12)

    const admin = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            name: 'Admin User',
            hashedPassword: password,
            role: 'ADMIN',
        },
    })

    const category = await prisma.category.upsert({
        where: { slug: 'electronics' },
        update: {},
        create: {
            name: 'Electronics',
            slug: 'electronics',
        },
    })

    await prisma.product.create({
        data: {
            name: 'High-end Headphones',
            slug: 'high-end-headphones',
            description: 'Noise cancelling headphones',
            price: 299.99,
            stock: 50,
            isFeatured: true,
            categoryId: category.id,
            images: {
                create: [
                    { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80' }
                ]
            }
        }
    })

    console.log({ admin })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
