import type { ProductId } from "../catalog/contracts";
import type { Money } from "../shared/money";
import type { OpaqueReference, UUID } from "../shared/result";

export type OrderState =
  | "pending_confirmation"
  | "awaiting_payment"
  | "paid"
  | "preparing"
  | "ready_for_dispatch"
  | "dispatched"
  | "delivered"
  | "completed"
  | "cancelled"
  | "refunded";

export interface OrderLine {
  readonly productId: ProductId;
  readonly variantId: UUID;
  readonly description: string;
  readonly quantity: number;
  readonly unitPrice: Money;
}

export interface Order {
  readonly id: UUID;
  readonly reference: OpaqueReference<"order">;
  readonly state: OrderState;
  readonly lines: readonly OrderLine[];
  readonly total: Money;
  readonly createdAt: string;
  readonly updatedAt: string;
}

const TRANSITIONS: Readonly<Record<OrderState, readonly OrderState[]>> = {
  pending_confirmation: ["awaiting_payment", "cancelled"],
  awaiting_payment: ["paid", "cancelled"],
  paid: ["preparing", "cancelled", "refunded"],
  preparing: ["ready_for_dispatch", "cancelled", "refunded"],
  ready_for_dispatch: ["dispatched", "cancelled", "refunded"],
  dispatched: ["delivered", "refunded"],
  delivered: ["completed", "refunded"],
  completed: [],
  cancelled: [],
  refunded: [],
};

export function canTransitionOrder(from: OrderState, to: OrderState): boolean {
  return TRANSITIONS[from]?.includes(to) ?? false;
}
