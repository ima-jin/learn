import { createDb } from '@ima-jin/db/server';
import { getServerConfig } from '../lib/self-secrets';
import * as schema from './schema';

// Imported only by the delayed server module inside createVaultBoot.start().
export function createDatabase() {
  const { databaseUrl } = getServerConfig();
  return createDb(schema, { url: databaseUrl, allocation: 1 });
}
