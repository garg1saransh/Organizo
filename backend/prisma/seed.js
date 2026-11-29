const bcrypt = require('bcryptjs');
const { PrismaLibSql } = require('@prisma/adapter-libsql');
const prismaPkg = require('@prisma/client');

const { PrismaClient } = prismaPkg;
const url = process.env.DATABASE_URL || 'file:./dev.db';
const adapter = new PrismaLibSql({ url });
const prisma = new PrismaClient({ adapter });

async function seed() {
  const hash = await bcrypt.hash('demo@123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: { password: hash },
    create: { email: 'demo@example.com', password: hash, name: 'Demo User' },
  });
  console.log('Seeded demo user:', user.email);
}

seed()
  .catch((e) => {
    console.error('Seed error:', e);
  })
  .finally(async () => {
    process.exit(0);
  });
