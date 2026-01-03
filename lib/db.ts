import { PrismaClient } from '@prisma/client'

const prismaClientSingleton = () => {
    return new PrismaClient()
}

// Global scope definition for type safety
declare global {
    var prisma: undefined | ReturnType<typeof prismaClientSingleton>
}

// Use existing instance in development to avoid exhausted database connections
const db = globalThis.prisma ?? prismaClientSingleton()

export default db

if (process.env.NODE_ENV !== 'production') globalThis.prisma = db
