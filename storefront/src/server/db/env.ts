export type DatabaseSslMode = "disable" | "require";

export interface DatabaseEnv {
  readonly databaseUrl: string;
  readonly sslMode: DatabaseSslMode;
}

const POSTGRES_PROTOCOLS = new Set(["postgres:", "postgresql:"]);
const SSL_MODES = new Set<DatabaseSslMode>(["disable", "require"]);

export function parseDatabaseEnv(env: NodeJS.ProcessEnv | Record<string, string | undefined>): DatabaseEnv {
  const databaseUrl = env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required for the PostgreSQL backend");
  }

  let parsed: URL;
  try {
    parsed = new URL(databaseUrl);
  } catch {
    throw new Error("DATABASE_URL must be a valid URL");
  }

  if (!POSTGRES_PROTOCOLS.has(parsed.protocol)) {
    throw new Error("DATABASE_URL must use a PostgreSQL connection URL");
  }

  const sslMode = env.DATABASE_SSL_MODE ?? "require";
  if (!SSL_MODES.has(sslMode as DatabaseSslMode)) {
    throw new Error("DATABASE_SSL_MODE must be a supported SSL mode: disable or require");
  }

  return Object.freeze({
    databaseUrl,
    sslMode: sslMode as DatabaseSslMode,
  });
}

let cachedDatabaseEnv: DatabaseEnv | undefined;

export function getDatabaseEnv(): DatabaseEnv {
  cachedDatabaseEnv ??= parseDatabaseEnv(process.env);
  return cachedDatabaseEnv;
}

/**
 * Returns true when DATABASE_URL is present and looks like a valid postgres URL.
 * Use this for graceful fallback paths - NOT for production guards.
 * Production code should call getDatabaseEnv() and let it throw on misconfiguration.
 */
export function isDbConfigured(): boolean {
  const url = process.env.DATABASE_URL;
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return POSTGRES_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}
