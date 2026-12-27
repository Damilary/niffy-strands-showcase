import { describe, expect, it } from "vitest";

import { createDatabaseClient } from "./client";

describe("createDatabaseClient", () => {
  it("constructs a Drizzle client from validated config without opening a connection", () => {
    const database = createDatabaseClient({
      databaseUrl: "postgres://localhost:5432/niffy_strands",
      sslMode: "disable",
    });

    expect(database).toMatchObject({
      db: expect.any(Object),
      queryClient: expect.any(Function),
      close: expect.any(Function),
    });
  });
});
