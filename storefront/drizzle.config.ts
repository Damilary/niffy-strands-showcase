import { defineConfig } from "drizzle-kit";

import { parseDatabaseEnv } from "./src/server/db/env";

const config = parseDatabaseEnv(process.env);

export default defineConfig({
  schema: "./src/server/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: config.databaseUrl,
    ssl: config.sslMode === "require" ? true : false,
  },
  strict: true,
  verbose: true,
});
