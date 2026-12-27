/**
 * src/lib/catalog-db.ts
 *
 * DB-backed product queries for the Niffy Strands storefront.
 * Falls back to static JSON content when DATABASE_URL is not configured,
 * so the storefront remains functional locally without a DB connection.
 *
 * Usage:
 *   import { getProducts, getProductBySlug } from "@/lib/catalog-db";
 *
 * Migration path:
 *   1. Set DATABASE_URL in .env.local
 *   2. Run: npm run db:migrate
 *   3. Seed products via the admin seeder (see docs/ops/)
 *   4. Swap catalog/page.tsx import from "@/lib/catalog" to "@/lib/catalog-db"
 */

import { db, isDbAvailable } from "@/server/db";
import { products, productVariants } from "@/server/db/schema";
import { eq, asc } from "drizzle-orm";

// Static fallback (existing content layer)
import { getProducts as getStaticProducts, getProductBySlug as getStaticProductBySlug } from "@/lib/catalog";
import type { Product } from "@/lib/catalog";

// ─── DB Shape → UI Product Shape ────────────────────────────────────────────

/**
 * Maps a DB product row + its variants to the UI Product type
 * that CatalogContent and ProductCard already consume.
 *
 * Preserves backward compatibility with the existing UI without changes.
 */
function dbRowToProduct(
  row: typeof products.$inferSelect,
  variants: (typeof productVariants.$inferSelect)[]
): Product {
  const priceMin = variants.length > 0
    ? Math.min(...variants.map((v) => v.priceAmountMinor))
    : 0;
  const priceMax = variants.length > 0
    ? Math.max(...variants.map((v) => v.priceAmountMinor))
    : 0;

  const formatNgn = (minor: number) =>
    `₦${(minor / 100).toLocaleString("en-NG", { minimumFractionDigits: 0 })}`;

  const priceRange =
    priceMin === priceMax
      ? formatNgn(priceMin)
      : `${formatNgn(priceMin)} - ${formatNgn(priceMax)}`;

  const lengths = [...new Set(variants.map((v) => v.length))];
  const textures = [...new Set(variants.map((v) => v.texture))];

  return {
    slug: row.slug,
    title: row.name,
    category: textures[0] ?? "Units",
    texture: textures[0] ?? "",
    priceRange,
    description: row.description ?? "",
    features: [],
    lengths,
    addOns: [],
    images: [],
    whatsappTemplate: "",
  };
}

// ─── Public Query Functions ──────────────────────────────────────────────────

/**
 * Returns all active products, sorted by name.
 * Falls back to static JSON if the DB is not configured.
 */
export async function getProducts(): Promise<Product[]> {
  if (!isDbAvailable()) {
    return getStaticProducts();
  }

  try {
    const rows = await db
      .select()
      .from(products)
      .where(eq(products.status, "active"))
      .orderBy(asc(products.name));

    const result: Product[] = [];
    for (const row of rows) {
      const variants = await db
        .select()
        .from(productVariants)
        .where(eq(productVariants.productId, row.id));
      result.push(dbRowToProduct(row, variants));
    }
    return result;
  } catch {
    // DB reachable but query failed - fall back silently
    return getStaticProducts();
  }
}

/**
 * Returns a single product by slug.
 * Falls back to static JSON if the DB is not configured.
 */
export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  if (!isDbAvailable()) {
    return getStaticProductBySlug(slug);
  }

  try {
    const [row] = await db
      .select()
      .from(products)
      .where(eq(products.slug, slug))
      .limit(1);

    if (!row) return undefined;

    const variants = await db
      .select()
      .from(productVariants)
      .where(eq(productVariants.productId, row.id));

    return dbRowToProduct(row, variants);
  } catch {
    return getStaticProductBySlug(slug);
  }
}
