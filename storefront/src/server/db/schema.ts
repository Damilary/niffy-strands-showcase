import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";

const id = uuid("id").primaryKey().defaultRandom();
const publicRef = text("public_ref").notNull();
const createdAt = timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = timestamp("updated_at", { withTimezone: true }).notNull().defaultNow();
const version = integer("version").notNull().default(1);

export const productStatus = pgEnum("product_status", ["draft", "active", "archived"]);
export const productAvailability = pgEnum("product_availability", [
  "in_stock",
  "low_stock",
  "made_to_order",
  "unavailable",
]);
export const customerChannel = pgEnum("customer_channel", ["whatsapp", "instagram", "website", "referral", "manual"]);
export const inquiryState = pgEnum("inquiry_state", ["draft", "submitted", "contacted", "quoted", "converted", "closed"]);
export const quoteState = pgEnum("quote_state", ["draft", "sent", "accepted", "declined", "expired"]);
export const orderState = pgEnum("order_state", [
  "pending_confirmation",
  "awaiting_payment",
  "paid",
  "preparing",
  "ready_for_dispatch",
  "dispatched",
  "delivered",
  "completed",
  "cancelled",
  "refunded",
]);
export const serviceRequestState = pgEnum("service_request_state", [
  "submitted",
  "assessment",
  "quoted",
  "awaiting_deposit",
  "received",
  "in_progress",
  "quality_check",
  "ready",
  "returned",
  "completed",
  "cancelled",
]);
export const inventoryMovementType = pgEnum("inventory_movement_type", [
  "stock_in",
  "reservation",
  "release",
  "sale",
  "adjustment",
  "return",
]);
export const outboxState = pgEnum("outbox_state", ["pending", "processing", "sent", "failed"]);

export const customers = pgTable(
  "customers",
  {
    id,
    publicRef,
    displayName: text("display_name"),
    phoneE164: text("phone_e164"),
    email: text("email"),
    preferredChannel: customerChannel("preferred_channel").notNull().default("whatsapp"),
    whatsappOptIn: boolean("whatsapp_opt_in").notNull().default(false),
    metadata: jsonb("metadata").notNull().default({}),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("customers_public_ref_unique").on(table.publicRef),
    index("customers_phone_idx").on(table.phoneE164),
    index("customers_email_idx").on(table.email),
  ],
);

export const products = pgTable(
  "products",
  {
    id,
    publicRef,
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    description: text("description"),
    status: productStatus("status").notNull().default("draft"),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("products_public_ref_unique").on(table.publicRef),
    unique("products_slug_unique").on(table.slug),
    index("products_status_idx").on(table.status),
  ],
);

export const productVariants = pgTable(
  "product_variants",
  {
    id,
    publicRef,
    productId: uuid("product_id").notNull().references(() => products.id),
    sku: text("sku").notNull(),
    length: text("length").notNull(),
    texture: text("texture").notNull(),
    lace: text("lace").notNull(),
    density: text("density").notNull(),
    configuration: text("configuration").notNull(),
    priceAmountMinor: integer("price_amount_minor").notNull(),
    currency: text("currency").notNull().default("NGN"),
    availability: productAvailability("availability").notNull().default("made_to_order"),
    active: boolean("active").notNull().default(true),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("product_variants_public_ref_unique").on(table.publicRef),
    unique("product_variants_sku_unique").on(table.sku),
    index("product_variants_product_idx").on(table.productId),
    index("product_variants_availability_idx").on(table.availability),
    check("product_variants_price_non_negative", sql`${table.priceAmountMinor} >= 0`),
    check("product_variants_currency_ngn", sql`${table.currency} in ('NGN')`),
  ],
);

export const inquiries = pgTable(
  "inquiries",
  {
    id,
    publicRef,
    customerId: uuid("customer_id").references(() => customers.id),
    productId: uuid("product_id").references(() => products.id),
    sourceChannel: customerChannel("source_channel").notNull().default("whatsapp"),
    state: inquiryState("state").notNull().default("submitted"),
    message: text("message"),
    whatsappThreadRef: text("whatsapp_thread_ref"),
    metadata: jsonb("metadata").notNull().default({}),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("inquiries_public_ref_unique").on(table.publicRef),
    index("inquiries_customer_idx").on(table.customerId),
    index("inquiries_product_idx").on(table.productId),
    index("inquiries_state_idx").on(table.state),
  ],
);

export const quotes = pgTable(
  "quotes",
  {
    id,
    publicRef,
    inquiryId: uuid("inquiry_id").notNull().references(() => inquiries.id),
    customerId: uuid("customer_id").references(() => customers.id),
    state: quoteState("state").notNull().default("draft"),
    totalAmountMinor: integer("total_amount_minor").notNull().default(0),
    currency: text("currency").notNull().default("NGN"),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("quotes_public_ref_unique").on(table.publicRef),
    index("quotes_inquiry_idx").on(table.inquiryId),
    index("quotes_customer_idx").on(table.customerId),
    index("quotes_state_idx").on(table.state),
    check("quotes_total_non_negative", sql`${table.totalAmountMinor} >= 0`),
    check("quotes_currency_ngn", sql`${table.currency} in ('NGN')`),
  ],
);

export const quoteLines = pgTable(
  "quote_lines",
  {
    id,
    quoteId: uuid("quote_id").notNull().references(() => quotes.id),
    productVariantId: uuid("product_variant_id").references(() => productVariants.id),
    description: text("description").notNull(),
    quantity: integer("quantity").notNull(),
    unitPriceAmountMinor: integer("unit_price_amount_minor").notNull(),
    currency: text("currency").notNull().default("NGN"),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    index("quote_lines_quote_idx").on(table.quoteId),
    index("quote_lines_variant_idx").on(table.productVariantId),
    check("quote_lines_quantity_positive", sql`${table.quantity} > 0`),
    check("quote_lines_unit_price_non_negative", sql`${table.unitPriceAmountMinor} >= 0`),
    check("quote_lines_currency_ngn", sql`${table.currency} in ('NGN')`),
  ],
);

export const orders = pgTable(
  "orders",
  {
    id,
    publicRef,
    customerId: uuid("customer_id").references(() => customers.id),
    inquiryId: uuid("inquiry_id").references(() => inquiries.id),
    quoteId: uuid("quote_id").references(() => quotes.id),
    state: orderState("state").notNull().default("pending_confirmation"),
    conversionChannel: customerChannel("conversion_channel").notNull().default("whatsapp"),
    totalAmountMinor: integer("total_amount_minor").notNull().default(0),
    currency: text("currency").notNull().default("NGN"),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("orders_public_ref_unique").on(table.publicRef),
    index("orders_customer_idx").on(table.customerId),
    index("orders_inquiry_idx").on(table.inquiryId),
    index("orders_quote_idx").on(table.quoteId),
    index("orders_state_idx").on(table.state),
    check("orders_total_non_negative", sql`${table.totalAmountMinor} >= 0`),
    check("orders_currency_ngn", sql`${table.currency} in ('NGN')`),
  ],
);

export const orderLines = pgTable(
  "order_lines",
  {
    id,
    orderId: uuid("order_id").notNull().references(() => orders.id),
    productId: uuid("product_id").references(() => products.id),
    productVariantId: uuid("product_variant_id").references(() => productVariants.id),
    description: text("description").notNull(),
    quantity: integer("quantity").notNull(),
    unitPriceAmountMinor: integer("unit_price_amount_minor").notNull(),
    currency: text("currency").notNull().default("NGN"),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    index("order_lines_order_idx").on(table.orderId),
    index("order_lines_product_idx").on(table.productId),
    index("order_lines_variant_idx").on(table.productVariantId),
    check("order_lines_quantity_positive", sql`${table.quantity} > 0`),
    check("order_lines_unit_price_non_negative", sql`${table.unitPriceAmountMinor} >= 0`),
    check("order_lines_currency_ngn", sql`${table.currency} in ('NGN')`),
  ],
);

export const serviceOfferings = pgTable(
  "service_offerings",
  {
    id,
    publicRef,
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    description: text("description"),
    startingPriceAmountMinor: integer("starting_price_amount_minor"),
    currency: text("currency").notNull().default("NGN"),
    active: boolean("active").notNull().default(true),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("service_offerings_public_ref_unique").on(table.publicRef),
    unique("service_offerings_slug_unique").on(table.slug),
    index("service_offerings_active_idx").on(table.active),
    check("service_offerings_starting_price_non_negative", sql`${table.startingPriceAmountMinor} is null or ${table.startingPriceAmountMinor} >= 0`),
    check("service_offerings_currency_ngn", sql`${table.currency} in ('NGN')`),
  ],
);

export const serviceRequests = pgTable(
  "service_requests",
  {
    id,
    publicRef,
    serviceId: uuid("service_id").notNull().references(() => serviceOfferings.id),
    customerId: uuid("customer_id").references(() => customers.id),
    orderId: uuid("order_id").references(() => orders.id),
    state: serviceRequestState("state").notNull().default("submitted"),
    scheduledFor: timestamp("scheduled_for", { withTimezone: true }),
    notes: text("notes"),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("service_requests_public_ref_unique").on(table.publicRef),
    index("service_requests_service_idx").on(table.serviceId),
    index("service_requests_customer_idx").on(table.customerId),
    index("service_requests_order_idx").on(table.orderId),
    index("service_requests_state_idx").on(table.state),
  ],
);

export const inventoryLocations = pgTable(
  "inventory_locations",
  {
    id,
    publicRef,
    name: text("name").notNull(),
    type: text("type").notNull(),
    active: boolean("active").notNull().default(true),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("inventory_locations_public_ref_unique").on(table.publicRef),
    index("inventory_locations_active_idx").on(table.active),
  ],
);

export const inventoryItems = pgTable(
  "inventory_items",
  {
    id,
    productVariantId: uuid("product_variant_id").notNull().references(() => productVariants.id),
    locationId: uuid("location_id").notNull().references(() => inventoryLocations.id),
    quantityOnHand: integer("quantity_on_hand").notNull().default(0),
    quantityReserved: integer("quantity_reserved").notNull().default(0),
    reorderPoint: integer("reorder_point").notNull().default(0),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("inventory_items_variant_location_unique").on(table.productVariantId, table.locationId),
    index("inventory_items_variant_idx").on(table.productVariantId),
    index("inventory_items_location_idx").on(table.locationId),
    check("inventory_items_on_hand_non_negative", sql`${table.quantityOnHand} >= 0`),
    check("inventory_items_reserved_non_negative", sql`${table.quantityReserved} >= 0`),
  ],
);

export const inventoryMovements = pgTable(
  "inventory_movements",
  {
    id,
    inventoryItemId: uuid("inventory_item_id").notNull().references(() => inventoryItems.id),
    movementType: inventoryMovementType("movement_type").notNull(),
    quantityDelta: integer("quantity_delta").notNull(),
    reason: text("reason"),
    relatedOrderId: uuid("related_order_id").references(() => orders.id),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    index("inventory_movements_item_idx").on(table.inventoryItemId),
    index("inventory_movements_order_idx").on(table.relatedOrderId),
    index("inventory_movements_type_idx").on(table.movementType),
  ],
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id,
    actorRef: text("actor_ref"),
    action: text("action").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: uuid("entity_id"),
    before: jsonb("before"),
    after: jsonb("after"),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    index("audit_logs_entity_idx").on(table.entityType, table.entityId),
    index("audit_logs_action_idx").on(table.action),
  ],
);

export const outboxEvents = pgTable(
  "outbox_events",
  {
    id,
    publicRef,
    topic: text("topic").notNull(),
    state: outboxState("state").notNull().default("pending"),
    payload: jsonb("payload").notNull(),
    attempts: integer("attempts").notNull().default(0),
    availableAt: timestamp("available_at", { withTimezone: true }).notNull().defaultNow(),
    sentAt: timestamp("sent_at", { withTimezone: true }),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("outbox_events_public_ref_unique").on(table.publicRef),
    index("outbox_events_state_available_idx").on(table.state, table.availableAt),
  ],
);

export const idempotencyKeys = pgTable(
  "idempotency_keys",
  {
    id,
    scope: text("scope").notNull(),
    key: text("key").notNull(),
    requestHash: text("request_hash").notNull(),
    responseBody: jsonb("response_body"),
    statusCode: integer("status_code"),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("idempotency_keys_scope_key_unique").on(table.scope, table.key),
    index("idempotency_keys_expires_idx").on(table.expiresAt),
  ],
);

export const providerEvents = pgTable(
  "provider_events",
  {
    id,
    provider: text("provider").notNull(),
    providerEventId: text("provider_event_id").notNull(),
    eventType: text("event_type").notNull(),
    payload: jsonb("payload").notNull(),
    processedAt: timestamp("processed_at", { withTimezone: true }),
    createdAt,
    updatedAt,
    version,
  },
  (table) => [
    unique("provider_events_provider_event_unique").on(table.provider, table.providerEventId),
    index("provider_events_type_idx").on(table.eventType),
    index("provider_events_processed_idx").on(table.processedAt),
  ],
);

export const DATABASE_TABLES = [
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
] as const;

export const schema = {
  catalog: { products, productVariants },
  crm: { customers, inquiries, quotes, quoteLines },
  commerce: { orders, orderLines },
  services: { serviceOfferings, serviceRequests },
  operations: { inventoryLocations, inventoryItems, inventoryMovements },
  platform: { auditLogs, outboxEvents, idempotencyKeys, providerEvents },
} as const;
