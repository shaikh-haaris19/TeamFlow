import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';
import fs from 'fs';

export default defineConfig({
  out: './drizzle',
  schema: './src/db_config/schema/allSchemas.ts',
  dialect: 'mysql',
  dbCredentials: {
    host: process.env.DB_HOST!,
    port: 4000,
    user: process.env.DB_USER!,
    password: process.env.DB_PASSWORD!,
    database: process.env.DB_NAME!,
    ssl: {
      rejectUnauthorized: true,
      ca: fs.readFileSync('./certs/isrgrootx1.pem', 'utf-8'),
    },
  },
});