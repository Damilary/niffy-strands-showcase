import { describe, expect, it } from "vitest";

import {
  getFeaturedProducts,
  getProductBySlug,
  getProducts,
  getServiceBySlug,
  getServices,
} from "./catalog";

describe("catalog data helpers", () => {
  it("returns product entries from the shared catalog content", () => {
    const products = getProducts();

    expect(products.length).toBeGreaterThan(1);
    expect(products[0]).toMatchObject({
      slug: "signature-bone-straight",
      category: "Weekend Luxury",
    });
  });

  it("returns featured products as a trimmed subset", () => {
    const featured = getFeaturedProducts(3);

    expect(featured).toHaveLength(3);
    expect(featured.map((product) => product.slug)).toEqual([
      "signature-bone-straight",
      "luxury-deep-wave",
      "soft-water-wave",
    ]);
  });

  it("returns a matching product when a slug exists", () => {
    const product = getProductBySlug("luxury-deep-wave");

    expect(product?.texture).toBe("Deep Wave");
  });

  it("preserves merchandising metadata on products", () => {
    const product = getProductBySlug("signature-bone-straight");

    expect(product).toMatchObject({
      featured: true,
      badges: expect.arrayContaining(["Best Seller"]),
      stockNote: expect.any(String),
      deliveryNote: expect.any(String),
      proofSnippet: expect.any(String),
    });
    expect(product?.faq?.length).toBeGreaterThan(1);
  });

  it("returns service entries from the shared service content", () => {
    const services = getServices();

    expect(services.length).toBeGreaterThan(1);
    expect(services[0]?.slug).toBe("full-wig-revamp");
  });

  it("returns a matching service when a slug exists", () => {
    const service = getServiceBySlug("professional-coloring");

    expect(service?.title).toBe("The Color Bar");
  });
});
