import 'dotenv/config';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import * as prismaPkg from '@prisma/client';

const { PrismaClient: AnyPrismaClient } = prismaPkg as any;

const url = process.env.DATABASE_URL || 'file:./dev.db';
const adapter = new PrismaLibSql({ url });

// Fallback: if PrismaClient is missing, throw clear error at startup
if (!AnyPrismaClient) {
  throw new Error('PrismaClient is not exported from @prisma/client. Check Prisma version and regenerate client.');
}

const prisma = new AnyPrismaClient({ adapter });

export default prisma;