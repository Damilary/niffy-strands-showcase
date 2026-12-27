import { describe, expect, it } from "vitest";

import { DATABASE_TABLES, schema } from "./schema";

describe("database schema foundation", () => {
  it("exports one authoritative schema table list across required domains", () => {
    expect(DATABASE_TABLES).toEqual([
      "customers",
      "products",
      "product_variants",
      "inquiries",
      "quotes",
      "quote_lines",
      "orders",
      "order_lines",
      "service_offerings",
      "service_requests",
      "inventory_locations",
      "inventory_items",
      "inventory_movements",
      "audit_logs",
      "outbox_events",
      "idempotency_keys",
      "provider_events",
    ]);
  });

  it("keeps schema exports grouped by business domain", () => {
    expect(Object.keys(schema.catalog).sort()).toEqual(["productVariants", "products"]);
    expect(Object.keys(schema.crm).sort()).toEqual(["customers", "inquiries", "quoteLines", "quotes"]);
    expect(Object.keys(schema.commerce).sort()).toEqual(["orderLines", "orders"]);
    expect(Object.keys(schema.services).sort()).toEqual(["serviceOfferings", "serviceRequests"]);
    expect(Object.keys(schema.operations).sort()).toEqual(["inventoryItems", "inventoryLocations", "inventoryMovements"]);
    expect(Object.keys(schema.platform).sort()).toEqual([
      "auditLogs",
      "idempotencyKeys",
      "outboxEvents",
      "providerEvents",
    ]);
  });
});
