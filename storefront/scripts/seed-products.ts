/**
 * scripts/seed-products.ts
 *
 * Seeds the Niffy Strands product catalog from the static content JSON files
 * into the Drizzle Postgres database.
 *
 * Run once after your first `npm run db:migrate`:
 *   npx tsx scripts/seed-products.ts
 *
 * Safe to re-run - uses upsert on slug. Existing records are updated, not duplicated.
 *
 * Requirements:
 *   - DATABASE_URL set in .env.local (or environment)
 *   - Database schema migrated: npm run db:migrate
 */

import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { products, productVariants } from "../src/server/db/schema";
import { eq } from "drizzle-orm";
import productsData from "../src/content/products.json" assert { type: "json" };

// ─── Types ───────────────────────────────────────────────────────────────────

interface StaticProduct {
  slug: string;
  title: string;
  category: string;
  texture: string;
  priceRange: string;
  description: string;
  features: string[];
  lengths: string[];
  addOns: { name: string; price: string }[];
  images: string[];
  whatsappTemplate: string;
  featured?: boolean;
  sortOrder?: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Parse "₦20,000" or "₦20,000 - ₦35,000" into minor units (kobo).
 * Returns the lower bound for single prices, 0 if unparseable.
 */
function parseNgnMinor(priceRange: string): { min: number; max: number } {
  const cleaned = priceRange.replace(/[₦,]/g, "").trim();
  const parts = cleaned.split(/\s*[ - -]\s*/);
  const parse = (s: string) => {
    const n = parseFloat(s.trim());
    return isNaN(n) ? 0 : Math.round(n * 100);
  };
  const min = parse(parts[0] ?? "0");
  const max = parts.length > 1 ? parse(parts[1] ?? "0") : min;
  return { min, max };
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function seed() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error(
      "❌ DATABASE_URL is not set. Copy .env.example to .env.local and fill in values.",
    );
    process.exit(1);
  }

  const client = postgres(databaseUrl, {
    max: 1,
    ssl: process.env.DATABASE_SSL_MODE === "disable" ? false : "require",
  });
  const db = drizzle(client);

  console.log(
    `\n🌱 Seeding ${productsData.length} products into Niffy Strands catalog...\n`,
  );

  let upserted = 0;
  let variantsCreated = 0;

  for (const raw of productsData as StaticProduct[]) {
    const { min, max } = parseNgnMinor(raw.priceRange);

    // Upsert product
    const [existing] = await db
      .select({ id: products.id })
      .from(products)
      .where(eq(products.slug, raw.slug))
      .limit(1);

    let productId: string;

    if (existing) {
      await db
        .update(products)
        .set({
          name: raw.title,
          description: raw.description,
          status: "active",
          updatedAt: new Date(),
        })
        .where(eq(products.slug, raw.slug));
      productId = existing.id;
      console.log(`  ↻ Updated:  ${raw.slug}`);
    } else {
      const [inserted] = await db
        .insert(products)
        .values({
          publicRef: `PRD-${raw.slug.toUpperCase().replace(/-/g, "_")}`,
          slug: raw.slug,
          name: raw.title,
          description: raw.description,
          status: "active",
        })
        .returning({ id: products.id });
      productId = inserted!.id;
      console.log(`  ✚ Inserted: ${raw.slug}`);
    }
    upserted++;

    // Create variants for each length at interpolated price
    const lengths = raw.lengths.length > 0 ? raw.lengths : ['14"'];
    const priceStep =
      lengths.length > 1 ? (max - min) / (lengths.length - 1) : 0;

    for (let i = 0; i < lengths.length; i++) {
      const length = lengths[i]!;
      const sku = `${raw.slug}-${slugify(length)}`;
      const price = Math.round(min + priceStep * i);

      const [existingVariant] = await db
        .select({ id: productVariants.id })
        .from(productVariants)
        .where(eq(productVariants.sku, sku))
        .limit(1);

      if (!existingVariant) {
        await db.insert(productVariants).values({
          publicRef: `VAR-${sku.toUpperCase().replace(/-/g, "_")}`,
          productId,
          sku,
          length,
          texture: raw.texture,
          lace: "360",
          density: "180%",
          configuration: "default",
          priceAmountMinor: price,
          currency: "NGN",
          availability: "made_to_order",
          active: true,
        });
        variantsCreated++;
      }
    }
  }

  await client.end();

  console.log(`\n✅ Seed complete.`);
  console.log(`   Products upserted: ${upserted}`);
  console.log(`   Variants created:  ${variantsCreated}`);
  console.log(`\nNext steps:`);
  console.log(
    `   1. Switch catalog/page.tsx to import from "@/lib/catalog-db"`,
  );
  console.log(`   2. Run: npm run dev`);
  console.log(`   3. Visit /catalog - products now served from Postgres\n`);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
