import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { PrismaClient, UserRole, UserStatus } from '../generated/prisma/client';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main(): Promise<void> {
  await prisma.user.deleteMany();
  await prisma.department.deleteMany();

  const departments = await Promise.all([
    prisma.department.create({ data: { name: 'Engineering' } }),
    prisma.department.create({ data: { name: 'Marketing' } }),
    prisma.department.create({ data: { name: 'Human Resources' } }),
    prisma.department.create({ data: { name: 'Finance' } }),
  ]);

  const users = [
    {
      firstName: 'Alice',
      lastName: 'Johnson',
      email: 'alice.johnson@example.com',
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
      departmentId: departments[0].id,
    },
    {
      firstName: 'Bob',
      lastName: 'Smith',
      email: 'bob.smith@example.com',
      role: UserRole.EDITOR,
      status: UserStatus.ACTIVE,
      departmentId: departments[1].id,
    },
    {
      firstName: 'Carol',
      lastName: 'Williams',
      email: 'carol.williams@example.com',
      role: UserRole.VIEWER,
      status: UserStatus.INACTIVE,
      departmentId: departments[2].id,
    },
    {
      firstName: 'David',
      lastName: 'Brown',
      email: 'david.brown@example.com',
      role: UserRole.EDITOR,
      status: UserStatus.ACTIVE,
      departmentId: departments[0].id,
    },
    {
      firstName: 'Eva',
      lastName: 'Davis',
      email: 'eva.davis@example.com',
      role: UserRole.VIEWER,
      status: UserStatus.ACTIVE,
      departmentId: departments[3].id,
    },
  ];

  for (const user of users) {
    await prisma.user.create({ data: user });
  }

  console.log(`Seeded ${departments.length} departments and ${users.length} users.`);
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
