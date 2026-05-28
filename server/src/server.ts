import 'dotenv/config';
import { createApp } from './app';
import { prisma } from './config/prisma';

const PORT = Number(process.env.PORT) || 3001;

async function bootstrap(): Promise<void> {
  await prisma.$connect();
  console.log('Database connected.');

  const app = createApp();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
