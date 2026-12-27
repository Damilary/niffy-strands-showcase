import type { Money } from "../shared/money";
import type { OpaqueReference, UUID } from "../shared/result";

export type ProductId = UUID;
export type ProductReference = OpaqueReference<"product">;
export type ProductAvailability = "in_stock" | "low_stock" | "made_to_order" | "unavailable";

export interface ProductVariant {
  readonly id: UUID;
  readonly reference: OpaqueReference<"product-variant">;
  readonly length: string;
  readonly texture: string;
  readonly lace: string;
  readonly density: string;
  readonly configuration: string;
  readonly price: Money;
  readonly availability: ProductAvailability;
}

export interface CatalogProduct {
  readonly id: ProductId;
  readonly reference: ProductReference;
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  readonly variants: readonly ProductVariant[];
}
