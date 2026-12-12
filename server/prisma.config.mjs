import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'server/prisma/schema.prisma',
  migrations: {
    path: 'server/prisma/migrations',
  },
  datasource: {
    url: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/pakshi',
  },
});
