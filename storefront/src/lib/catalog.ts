import productsData from "../content/products.json";
import servicesData from "../content/services.json";
import testimonialsData from "../content/testimonials.json";

export type ProductAddOn = {
  name: string;
  price: string;
};

export type Product = {
  slug: string;
  title: string;
  category: string;
  texture: string;
  priceRange: string;
  description: string;
  features: string[];
  lengths: string[];
  addOns: ProductAddOn[];
  images: string[];
  whatsappTemplate: string;
  featured?: boolean;
  sortOrder?: number;
  badges?: string[];
  stockNote?: string;
  deliveryNote?: string;
  proofSnippet?: string;
  packagingNote?: string;
  deliveryTimeline?: string;
  popularity?: string;
  salesCount?: string;
  faq?: {
    question: string;
    answer: string;
  }[];
};

export type Service = {
  slug: string;
  title: string;
  serviceType: string;
  priceLabel: string;
  turnaround: string;
  description: string;
  benefits: string[];
  whatsappTemplate: string;
};

type Testimonial = {
  id: string;
  customerName: string;
  location: string;
  quote: string;
  proof: string;
};

export function getProducts() {
  return [...(productsData as Product[])].sort((left, right) => {
    const leftOrder = left.sortOrder ?? Number.MAX_SAFE_INTEGER;
    const rightOrder = right.sortOrder ?? Number.MAX_SAFE_INTEGER;

    return leftOrder - rightOrder;
  });
}

export function getFeaturedProducts(limit = 2) {
  return getProducts()
    .filter((product) => product.featured)
    .slice(0, limit);
}

export function getProductBySlug(slug: string) {
  return getProducts().find((product) => product.slug === slug);
}

export function getServices() {
  return servicesData as Service[];
}

export function getServiceBySlug(slug: string) {
  return getServices().find((service) => service.slug === slug);
}

export function getTestimonials() {
  return testimonialsData as Testimonial[];
}
