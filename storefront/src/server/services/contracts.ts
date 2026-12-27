import type { Money } from "../shared/money";
import type { OpaqueReference, UUID } from "../shared/result";

export type ServiceRequestState =
  | "submitted"
  | "assessment"
  | "quoted"
  | "awaiting_deposit"
  | "received"
  | "in_progress"
  | "quality_check"
  | "ready"
  | "returned"
  | "completed"
  | "cancelled";

export interface ServiceOffering {
  readonly id: UUID;
  readonly reference: OpaqueReference<"service">;
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  readonly startingPrice?: Money;
  readonly active: boolean;
}

export interface ServiceRequest {
  readonly id: UUID;
  readonly reference: OpaqueReference<"service-request">;
  readonly serviceId: UUID;
  readonly state: ServiceRequestState;
  readonly scheduledFor?: string;
  readonly notes?: string;
}

const TRANSITIONS: Readonly<Record<ServiceRequestState, readonly ServiceRequestState[]>> = {
  submitted: ["assessment", "cancelled"],
  assessment: ["quoted", "cancelled"],
  quoted: ["awaiting_deposit", "cancelled"],
  awaiting_deposit: ["received", "cancelled"],
  received: ["in_progress", "cancelled"],
  in_progress: ["quality_check", "cancelled"],
  quality_check: ["ready", "cancelled"],
  ready: ["returned", "cancelled"],
  returned: ["completed", "cancelled"],
  completed: [],
  cancelled: [],
};

export function canTransitionServiceRequest(from: ServiceRequestState, to: ServiceRequestState): boolean {
  return TRANSITIONS[from]?.includes(to) ?? false;
}
