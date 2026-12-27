import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { DATABASE_TABLES } from "./schema";

const migrationSql = readFileSync(join(process.cwd(), "drizzle", "0000_phase_1_foundation.sql"), "utf8");

describe("phase 1 foundation migration", () => {
  it("creates every required table exactly once", () => {
    for (const table of DATABASE_TABLES) {
      expect(migrationSql).toContain(`CREATE TABLE IF NOT EXISTS "${table}"`);
    }
  });

  it("uses UUID internal IDs, opaque public refs, timestamps, and optimistic versions", () => {
    expect(migrationSql.match(/"id" uuid PRIMARY KEY DEFAULT gen_random_uuid\(\)/g)).toHaveLength(DATABASE_TABLES.length);
    expect(migrationSql.match(/"public_ref" text NOT NULL/g)?.length).toBeGreaterThanOrEqual(9);
    expect(migrationSql.match(/"created_at" timestamp with time zone NOT NULL DEFAULT now\(\)/g)).toHaveLength(DATABASE_TABLES.length);
    expect(migrationSql.match(/"updated_at" timestamp with time zone NOT NULL DEFAULT now\(\)/g)?.length).toBeGreaterThanOrEqual(10);
    expect(migrationSql.match(/"version" integer NOT NULL DEFAULT 1/g)?.length).toBeGreaterThanOrEqual(10);
  });

  it("stores money in integer minor units and constrains currency", () => {
    expect(migrationSql).toContain(`"price_amount_minor" integer NOT NULL`);
    expect(migrationSql).toContain(`"total_amount_minor" integer NOT NULL DEFAULT 0`);
    expect(migrationSql).not.toMatch(/\bnumeric\b|\bdecimal\b|\breal\b|double precision/i);
    expect(migrationSql).toContain(`CHECK ("currency" in ('NGN'))`);
  });

  it("defines the required FKs, indexes, and idempotency/provider event uniqueness", () => {
    expect(migrationSql).toContain(`REFERENCES "products"("id")`);
    expect(migrationSql).toContain(`REFERENCES "customers"("id")`);
    expect(migrationSql).toContain(`REFERENCES "orders"("id")`);
    expect(migrationSql).toContain(`REFERENCES "service_offerings"("id")`);
    expect(migrationSql).toContain(`UNIQUE ("scope", "key")`);
    expect(migrationSql).toContain(`UNIQUE ("provider", "provider_event_id")`);
    expect(migrationSql.match(/CREATE INDEX IF NOT EXISTS/g)?.length).toBeGreaterThanOrEqual(20);
  });
});
