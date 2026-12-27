import type { ProductId } from "../catalog/contracts";
import type { Money } from "../shared/money";
import type { OpaqueReference, UUID } from "../shared/result";

export type InquiryState = "draft" | "submitted" | "contacted" | "quoted" | "converted" | "closed";
export type QuoteState = "draft" | "sent" | "accepted" | "declined" | "expired";

export interface Inquiry {
  readonly id: UUID;
  readonly reference: OpaqueReference<"inquiry">;
  readonly state: InquiryState;
  readonly customerName: string;
  readonly contact: string;
  readonly productId?: ProductId;
  readonly message?: string;
  readonly createdAt: string;
}

export interface QuoteLine {
  readonly description: string;
  readonly quantity: number;
  readonly unitPrice: Money;
}

export interface Quote {
  readonly id: UUID;
  readonly reference: OpaqueReference<"quote">;
  readonly inquiryId: UUID;
  readonly state: QuoteState;
  readonly lines: readonly QuoteLine[];
  readonly total: Money;
  readonly expiresAt: string;
}

const INQUIRY_TRANSITIONS: Readonly<Record<InquiryState, readonly InquiryState[]>> = {
  draft: ["submitted", "closed"],
  submitted: ["contacted", "closed"],
  contacted: ["quoted", "closed"],
  quoted: ["converted", "closed"],
  converted: [],
  closed: [],
};

const QUOTE_TRANSITIONS: Readonly<Record<QuoteState, readonly QuoteState[]>> = {
  draft: ["sent"],
  sent: ["accepted", "declined", "expired"],
  accepted: [],
  declined: [],
  expired: [],
};

export function canTransitionInquiry(from: InquiryState, to: InquiryState): boolean {
  return INQUIRY_TRANSITIONS[from]?.includes(to) ?? false;
}

export function canTransitionQuote(from: QuoteState, to: QuoteState): boolean {
  return QUOTE_TRANSITIONS[from]?.includes(to) ?? false;
}
