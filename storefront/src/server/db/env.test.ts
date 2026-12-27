import { describe, expect, it } from "vitest";

import { parseDatabaseEnv } from "./env";

describe("parseDatabaseEnv", () => {
  it("accepts a PostgreSQL URL and explicit SSL mode", () => {
    expect(
      parseDatabaseEnv({
        DATABASE_URL: "postgres://localhost:5432/niffy_strands",
        DATABASE_SSL_MODE: "disable",
      }),
    ).toEqual({
      databaseUrl: "postgres://localhost:5432/niffy_strands",
      sslMode: "disable",
    });
  });

  it.each([
    [{}, "DATABASE_URL"],
    [{ DATABASE_URL: "mysql://localhost:3306/niffy" }, "PostgreSQL"],
    [{ DATABASE_URL: "not-a-url" }, "valid URL"],
    [{ DATABASE_URL: "postgres://localhost:5432/niffy", DATABASE_SSL_MODE: "optional" }, "SSL"],
  ])("rejects invalid database env %#", (env, expectedMessage) => {
    expect(() => parseDatabaseEnv(env)).toThrow(expectedMessage);
  });
});
