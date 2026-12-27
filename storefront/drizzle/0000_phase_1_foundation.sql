CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE "product_status" AS ENUM ('draft', 'active', 'archived');
CREATE TYPE "product_availability" AS ENUM ('in_stock', 'low_stock', 'made_to_order', 'unavailable');
CREATE TYPE "customer_channel" AS ENUM ('whatsapp', 'instagram', 'website', 'referral', 'manual');
CREATE TYPE "inquiry_state" AS ENUM ('draft', 'submitted', 'contacted', 'quoted', 'converted', 'closed');
CREATE TYPE "quote_state" AS ENUM ('draft', 'sent', 'accepted', 'declined', 'expired');
CREATE TYPE "order_state" AS ENUM (
  'pending_confirmation',
  'awaiting_payment',
  'paid',
  'preparing',
  'ready_for_dispatch',
  'dispatched',
  'delivered',
  'completed',
  'cancelled',
  'refunded'
);
CREATE TYPE "service_request_state" AS ENUM (
  'submitted',
  'assessment',
  'quoted',
  'awaiting_deposit',
  'received',
  'in_progress',
  'quality_check',
  'ready',
  'returned',
  'completed',
  'cancelled'
);
CREATE TYPE "inventory_movement_type" AS ENUM ('stock_in', 'reservation', 'release', 'sale', 'adjustment', 'return');
CREATE TYPE "outbox_state" AS ENUM ('pending', 'processing', 'sent', 'failed');

CREATE TABLE IF NOT EXISTS "customers" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "public_ref" text NOT NULL,
  "display_name" text,
  "phone_e164" text,
  "email" text,
  "preferred_channel" "customer_channel" NOT NULL DEFAULT 'whatsapp',
  "whatsapp_opt_in" boolean NOT NULL DEFAULT false,
  "metadata" jsonb NOT NULL DEFAULT '{}',
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "customers_public_ref_unique" UNIQUE ("public_ref")
);

CREATE TABLE IF NOT EXISTS "products" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "public_ref" text NOT NULL,
  "slug" text NOT NULL,
  "name" text NOT NULL,
  "description" text,
  "status" "product_status" NOT NULL DEFAULT 'draft',
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "products_public_ref_unique" UNIQUE ("public_ref"),
  CONSTRAINT "products_slug_unique" UNIQUE ("slug")
);

CREATE TABLE IF NOT EXISTS "product_variants" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "public_ref" text NOT NULL,
  "product_id" uuid NOT NULL REFERENCES "products"("id"),
  "sku" text NOT NULL,
  "length" text NOT NULL,
  "texture" text NOT NULL,
  "lace" text NOT NULL,
  "density" text NOT NULL,
  "configuration" text NOT NULL,
  "price_amount_minor" integer NOT NULL,
  "currency" text NOT NULL DEFAULT 'NGN',
  "availability" "product_availability" NOT NULL DEFAULT 'made_to_order',
  "active" boolean NOT NULL DEFAULT true,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "product_variants_public_ref_unique" UNIQUE ("public_ref"),
  CONSTRAINT "product_variants_sku_unique" UNIQUE ("sku"),
  CONSTRAINT "product_variants_price_non_negative" CHECK ("price_amount_minor" >= 0),
  CONSTRAINT "product_variants_currency_ngn" CHECK ("currency" in ('NGN'))
);

CREATE TABLE IF NOT EXISTS "inquiries" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "public_ref" text NOT NULL,
  "customer_id" uuid REFERENCES "customers"("id"),
  "product_id" uuid REFERENCES "products"("id"),
  "source_channel" "customer_channel" NOT NULL DEFAULT 'whatsapp',
  "state" "inquiry_state" NOT NULL DEFAULT 'submitted',
  "message" text,
  "whatsapp_thread_ref" text,
  "metadata" jsonb NOT NULL DEFAULT '{}',
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "inquiries_public_ref_unique" UNIQUE ("public_ref")
);

CREATE TABLE IF NOT EXISTS "quotes" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "public_ref" text NOT NULL,
  "inquiry_id" uuid NOT NULL REFERENCES "inquiries"("id"),
  "customer_id" uuid REFERENCES "customers"("id"),
  "state" "quote_state" NOT NULL DEFAULT 'draft',
  "total_amount_minor" integer NOT NULL DEFAULT 0,
  "currency" text NOT NULL DEFAULT 'NGN',
  "expires_at" timestamp with time zone,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "quotes_public_ref_unique" UNIQUE ("public_ref"),
  CONSTRAINT "quotes_total_non_negative" CHECK ("total_amount_minor" >= 0),
  CONSTRAINT "quotes_currency_ngn" CHECK ("currency" in ('NGN'))
);

CREATE TABLE IF NOT EXISTS "quote_lines" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "quote_id" uuid NOT NULL REFERENCES "quotes"("id"),
  "product_variant_id" uuid REFERENCES "product_variants"("id"),
  "description" text NOT NULL,
  "quantity" integer NOT NULL,
  "unit_price_amount_minor" integer NOT NULL,
  "currency" text NOT NULL DEFAULT 'NGN',
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "quote_lines_quantity_positive" CHECK ("quantity" > 0),
  CONSTRAINT "quote_lines_unit_price_non_negative" CHECK ("unit_price_amount_minor" >= 0),
  CONSTRAINT "quote_lines_currency_ngn" CHECK ("currency" in ('NGN'))
);

CREATE TABLE IF NOT EXISTS "orders" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "public_ref" text NOT NULL,
  "customer_id" uuid REFERENCES "customers"("id"),
  "inquiry_id" uuid REFERENCES "inquiries"("id"),
  "quote_id" uuid REFERENCES "quotes"("id"),
  "state" "order_state" NOT NULL DEFAULT 'pending_confirmation',
  "conversion_channel" "customer_channel" NOT NULL DEFAULT 'whatsapp',
  "total_amount_minor" integer NOT NULL DEFAULT 0,
  "currency" text NOT NULL DEFAULT 'NGN',
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "orders_public_ref_unique" UNIQUE ("public_ref"),
  CONSTRAINT "orders_total_non_negative" CHECK ("total_amount_minor" >= 0),
  CONSTRAINT "orders_currency_ngn" CHECK ("currency" in ('NGN'))
);

CREATE TABLE IF NOT EXISTS "order_lines" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "order_id" uuid NOT NULL REFERENCES "orders"("id"),
  "product_id" uuid REFERENCES "products"("id"),
  "product_variant_id" uuid REFERENCES "product_variants"("id"),
  "description" text NOT NULL,
  "quantity" integer NOT NULL,
  "unit_price_amount_minor" integer NOT NULL,
  "currency" text NOT NULL DEFAULT 'NGN',
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "order_lines_quantity_positive" CHECK ("quantity" > 0),
  CONSTRAINT "order_lines_unit_price_non_negative" CHECK ("unit_price_amount_minor" >= 0),
  CONSTRAINT "order_lines_currency_ngn" CHECK ("currency" in ('NGN'))
);

CREATE TABLE IF NOT EXISTS "service_offerings" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "public_ref" text NOT NULL,
  "slug" text NOT NULL,
  "name" text NOT NULL,
  "description" text,
  "starting_price_amount_minor" integer,
  "currency" text NOT NULL DEFAULT 'NGN',
  "active" boolean NOT NULL DEFAULT true,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "service_offerings_public_ref_unique" UNIQUE ("public_ref"),
  CONSTRAINT "service_offerings_slug_unique" UNIQUE ("slug"),
  CONSTRAINT "service_offerings_starting_price_non_negative" CHECK ("starting_price_amount_minor" is null or "starting_price_amount_minor" >= 0),
  CONSTRAINT "service_offerings_currency_ngn" CHECK ("currency" in ('NGN'))
);

CREATE TABLE IF NOT EXISTS "service_requests" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "public_ref" text NOT NULL,
  "service_id" uuid NOT NULL REFERENCES "service_offerings"("id"),
  "customer_id" uuid REFERENCES "customers"("id"),
  "order_id" uuid REFERENCES "orders"("id"),
  "state" "service_request_state" NOT NULL DEFAULT 'submitted',
  "scheduled_for" timestamp with time zone,
  "notes" text,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "service_requests_public_ref_unique" UNIQUE ("public_ref")
);

CREATE TABLE IF NOT EXISTS "inventory_locations" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "public_ref" text NOT NULL,
  "name" text NOT NULL,
  "type" text NOT NULL,
  "active" boolean NOT NULL DEFAULT true,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "inventory_locations_public_ref_unique" UNIQUE ("public_ref")
);

CREATE TABLE IF NOT EXISTS "inventory_items" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "product_variant_id" uuid NOT NULL REFERENCES "product_variants"("id"),
  "location_id" uuid NOT NULL REFERENCES "inventory_locations"("id"),
  "quantity_on_hand" integer NOT NULL DEFAULT 0,
  "quantity_reserved" integer NOT NULL DEFAULT 0,
  "reorder_point" integer NOT NULL DEFAULT 0,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "inventory_items_variant_location_unique" UNIQUE ("product_variant_id", "location_id"),
  CONSTRAINT "inventory_items_on_hand_non_negative" CHECK ("quantity_on_hand" >= 0),
  CONSTRAINT "inventory_items_reserved_non_negative" CHECK ("quantity_reserved" >= 0)
);

CREATE TABLE IF NOT EXISTS "inventory_movements" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "inventory_item_id" uuid NOT NULL REFERENCES "inventory_items"("id"),
  "movement_type" "inventory_movement_type" NOT NULL,
  "quantity_delta" integer NOT NULL,
  "reason" text,
  "related_order_id" uuid REFERENCES "orders"("id"),
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS "audit_logs" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "actor_ref" text,
  "action" text NOT NULL,
  "entity_type" text NOT NULL,
  "entity_id" uuid,
  "before" jsonb,
  "after" jsonb,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS "outbox_events" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "public_ref" text NOT NULL,
  "topic" text NOT NULL,
  "state" "outbox_state" NOT NULL DEFAULT 'pending',
  "payload" jsonb NOT NULL,
  "attempts" integer NOT NULL DEFAULT 0,
  "available_at" timestamp with time zone NOT NULL DEFAULT now(),
  "sent_at" timestamp with time zone,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "outbox_events_public_ref_unique" UNIQUE ("public_ref")
);

CREATE TABLE IF NOT EXISTS "idempotency_keys" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "scope" text NOT NULL,
  "key" text NOT NULL,
  "request_hash" text NOT NULL,
  "response_body" jsonb,
  "status_code" integer,
  "expires_at" timestamp with time zone NOT NULL,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "idempotency_keys_scope_key_unique" UNIQUE ("scope", "key")
);

CREATE TABLE IF NOT EXISTS "provider_events" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "provider" text NOT NULL,
  "provider_event_id" text NOT NULL,
  "event_type" text NOT NULL,
  "payload" jsonb NOT NULL,
  "processed_at" timestamp with time zone,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "version" integer NOT NULL DEFAULT 1,
  CONSTRAINT "provider_events_provider_event_unique" UNIQUE ("provider", "provider_event_id")
);

CREATE INDEX IF NOT EXISTS "customers_phone_idx" ON "customers" ("phone_e164");
CREATE INDEX IF NOT EXISTS "customers_email_idx" ON "customers" ("email");
CREATE INDEX IF NOT EXISTS "products_status_idx" ON "products" ("status");
CREATE INDEX IF NOT EXISTS "product_variants_product_idx" ON "product_variants" ("product_id");
CREATE INDEX IF NOT EXISTS "product_variants_availability_idx" ON "product_variants" ("availability");
CREATE INDEX IF NOT EXISTS "inquiries_customer_idx" ON "inquiries" ("customer_id");
CREATE INDEX IF NOT EXISTS "inquiries_product_idx" ON "inquiries" ("product_id");
CREATE INDEX IF NOT EXISTS "inquiries_state_idx" ON "inquiries" ("state");
CREATE INDEX IF NOT EXISTS "quotes_inquiry_idx" ON "quotes" ("inquiry_id");
CREATE INDEX IF NOT EXISTS "quotes_customer_idx" ON "quotes" ("customer_id");
CREATE INDEX IF NOT EXISTS "quotes_state_idx" ON "quotes" ("state");
CREATE INDEX IF NOT EXISTS "quote_lines_quote_idx" ON "quote_lines" ("quote_id");
CREATE INDEX IF NOT EXISTS "quote_lines_variant_idx" ON "quote_lines" ("product_variant_id");
CREATE INDEX IF NOT EXISTS "orders_customer_idx" ON "orders" ("customer_id");
CREATE INDEX IF NOT EXISTS "orders_inquiry_idx" ON "orders" ("inquiry_id");
CREATE INDEX IF NOT EXISTS "orders_quote_idx" ON "orders" ("quote_id");
CREATE INDEX IF NOT EXISTS "orders_state_idx" ON "orders" ("state");
CREATE INDEX IF NOT EXISTS "order_lines_order_idx" ON "order_lines" ("order_id");
CREATE INDEX IF NOT EXISTS "order_lines_product_idx" ON "order_lines" ("product_id");
CREATE INDEX IF NOT EXISTS "order_lines_variant_idx" ON "order_lines" ("product_variant_id");
CREATE INDEX IF NOT EXISTS "service_offerings_active_idx" ON "service_offerings" ("active");
CREATE INDEX IF NOT EXISTS "service_requests_service_idx" ON "service_requests" ("service_id");
CREATE INDEX IF NOT EXISTS "service_requests_customer_idx" ON "service_requests" ("customer_id");
CREATE INDEX IF NOT EXISTS "service_requests_order_idx" ON "service_requests" ("order_id");
CREATE INDEX IF NOT EXISTS "service_requests_state_idx" ON "service_requests" ("state");
CREATE INDEX IF NOT EXISTS "inventory_locations_active_idx" ON "inventory_locations" ("active");
CREATE INDEX IF NOT EXISTS "inventory_items_variant_idx" ON "inventory_items" ("product_variant_id");
CREATE INDEX IF NOT EXISTS "inventory_items_location_idx" ON "inventory_items" ("location_id");
CREATE INDEX IF NOT EXISTS "inventory_movements_item_idx" ON "inventory_movements" ("inventory_item_id");
CREATE INDEX IF NOT EXISTS "inventory_movements_order_idx" ON "inventory_movements" ("related_order_id");
CREATE INDEX IF NOT EXISTS "inventory_movements_type_idx" ON "inventory_movements" ("movement_type");
CREATE INDEX IF NOT EXISTS "audit_logs_entity_idx" ON "audit_logs" ("entity_type", "entity_id");
CREATE INDEX IF NOT EXISTS "audit_logs_action_idx" ON "audit_logs" ("action");
CREATE INDEX IF NOT EXISTS "outbox_events_state_available_idx" ON "outbox_events" ("state", "available_at");
CREATE INDEX IF NOT EXISTS "idempotency_keys_expires_idx" ON "idempotency_keys" ("expires_at");
CREATE INDEX IF NOT EXISTS "provider_events_type_idx" ON "provider_events" ("event_type");
CREATE INDEX IF NOT EXISTS "provider_events_processed_idx" ON "provider_events" ("processed_at");
