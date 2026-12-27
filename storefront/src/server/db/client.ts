import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import type { DatabaseEnv } from "./env";
import { getDatabaseEnv } from "./env";
import * as schemaTables from "./schema";

export type Database = ReturnType<typeof drizzle<typeof schemaTables>>;

export interface DatabaseClient {
  readonly db: Database;
  readonly queryClient: ReturnType<typeof postgres>;
  readonly close: () => Promise<void>;
}

export function createDatabaseClient(config: DatabaseEnv): DatabaseClient {
  const queryClient = postgres(config.databaseUrl, {
    max: 10,
    prepare: false,
    ssl: config.sslMode === "require" ? "require" : false,
  });

  return {
    db: drizzle(queryClient, { schema: schemaTables }),
    queryClient,
    close: () => queryClient.end(),
  };
}

let cachedClient: DatabaseClient | undefined;

export function getDatabaseClient(): DatabaseClient {
  cachedClient ??= createDatabaseClient(getDatabaseEnv());
  return cachedClient;
}

export const db = new Proxy({} as Database, {
  get(_target, property, receiver) {
    return Reflect.get(getDatabaseClient().db, property, receiver);
  },
});
