import pkg from "@prisma/client";

const { PrismaClient } = pkg;

const prisma = new PrismaClient();  // Prisma 5 में adapter की जरूरत नहीं

export default prisma;
