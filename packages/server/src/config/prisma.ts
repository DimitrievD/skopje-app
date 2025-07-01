import { PrismaClient } from '@prisma/client';
import { config } from './index';

declare global {
  // allow global `var` declarations
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

const prisma =
  globalThis.prisma ??
  new PrismaClient({
    log: ['query'],
    datasources: {
      db: {
        url: config.databaseUrl,
      },
    },
  });

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma;

export default prisma;
export { prisma };
