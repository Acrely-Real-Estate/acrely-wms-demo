import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as schema from './schema.js';

// Fallback to in-memory SQLite database if no connection string is provided.
// In a real production environment, this would be a PostgreSQL connection string.
// (e.g. process.env.DATABASE_URL)
const client = createClient({
  url: process.env.DATABASE_URL || 'file:./local-wms.db',
});

export const db = drizzle(client, { schema });
