
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const email = process.env.LIBRARIAN_EMAIL;
  const password = process.env.LIBRARIAN_PASSWORD;

  if (!email || !password) {
    throw new Error('Set LIBRARIAN_EMAIL and LIBRARIAN_PASSWORD in .env');
  }

  if (Buffer.byteLength(password, 'utf8') > 72) {
    throw new Error('Librarian password must not exceed 72 bytes');
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: {
      passwordHash,
      role: 'LIBRARIAN',
    },
    create: {
      name: 'Library Administrator',
      email,
      passwordHash,
      role: 'LIBRARIAN',
    },
  });

  console.log('Librarian account created or updated.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
