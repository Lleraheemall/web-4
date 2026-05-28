import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool, PoolConfig } from 'pg';
import { PrismaClient } from '../../generated/prisma/client';

declare global {
  // eslint-disable-next-line no-var
  var __pool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

function getDatabaseConfig(): PoolConfig {
  const connectionString = process.env.DATABASE_URL;
  if (connectionString) {
    return { connectionString };
  }

  const host = process.env.DATABASE_HOST ?? process.env.PGHOST;
  const port = process.env.DATABASE_PORT
    ? Number(process.env.DATABASE_PORT)
    : process.env.PGPORT
    ? Number(process.env.PGPORT)
    : undefined;
  const user = process.env.DATABASE_USER ?? process.env.PGUSER;
  const password = process.env.DATABASE_PASSWORD ?? process.env.PGPASSWORD;
  const database = process.env.DATABASE_NAME ?? process.env.PGDATABASE;

  return {
    host,
    port,
    user,
    password,
    database,
  };
}

function createPrismaClient(): PrismaClient {
  const pool =
    global.__pool ??
    new Pool(getDatabaseConfig());

  if (process.env.NODE_ENV !== 'production') {
    global.__pool = pool;
  }

  const adapter = new PrismaPg(pool);

  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['query', 'warn', 'error'] : ['error'],
  });
}

export const prisma: PrismaClient = global.__prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  global.__prisma = prisma;
}
