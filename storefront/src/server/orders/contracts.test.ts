import { describe, expect, it } from "vitest";

import { canTransitionInquiry, canTransitionQuote, type InquiryState, type QuoteState } from "../inquiries/contracts";
import { canTransitionServiceRequest, type ServiceRequestState } from "../services/contracts";
import { asOpaqueReference, asRequestId, isOpaqueReference, isRequestId } from "../shared/result";
import { canTransitionOrder, type OrderState } from "./contracts";

function expectTransitionMatrix<State extends string>(
  states: readonly State[],
  canTransition: (from: State, to: State) => boolean,
  legalPairs: readonly (readonly [State, State])[],
): void {
  const legal = new Set(legalPairs.map(([from, to]) => `${from}\0${to}`));
  for (const from of states) for (const to of states) {
    expect(canTransition(from, to), `${from} -> ${to}`).toBe(legal.has(`${from}\0${to}`));
  }
  expect(canTransition("malformed" as State, states[0]), "malformed from").toBe(false);
  expect(canTransition(states[0], "malformed" as State), "malformed to").toBe(false);
}

describe("transition contracts", () => {
  it("exhaustively checks inquiry transitions", () => {
    const states: readonly InquiryState[] = ["draft", "submitted", "contacted", "quoted", "converted", "closed"];
    expectTransitionMatrix(states, canTransitionInquiry, [
      ["draft", "submitted"], ["draft", "closed"], ["submitted", "contacted"], ["submitted", "closed"],
      ["contacted", "quoted"], ["contacted", "closed"], ["quoted", "converted"], ["quoted", "closed"],
    ]);
  });

  it("exhaustively checks quote transitions", () => {
    const states: readonly QuoteState[] = ["draft", "sent", "accepted", "declined", "expired"];
    expectTransitionMatrix(states, canTransitionQuote, [
      ["draft", "sent"], ["sent", "accepted"], ["sent", "declined"], ["sent", "expired"],
    ]);
  });

  it("exhaustively checks order transitions", () => {
    const states: readonly OrderState[] = [
      "pending_confirmation", "awaiting_payment", "paid", "preparing", "ready_for_dispatch",
      "dispatched", "delivered", "completed", "cancelled", "refunded",
    ];
    expectTransitionMatrix(states, canTransitionOrder, [
      ["pending_confirmation", "awaiting_payment"], ["pending_confirmation", "cancelled"],
      ["awaiting_payment", "paid"], ["awaiting_payment", "cancelled"],
      ["paid", "preparing"], ["paid", "cancelled"], ["paid", "refunded"],
      ["preparing", "ready_for_dispatch"], ["preparing", "cancelled"], ["preparing", "refunded"],
      ["ready_for_dispatch", "dispatched"], ["ready_for_dispatch", "cancelled"], ["ready_for_dispatch", "refunded"],
      ["dispatched", "delivered"], ["dispatched", "refunded"],
      ["delivered", "completed"], ["delivered", "refunded"],
    ]);
  });

  it("exhaustively checks service transitions", () => {
    const states: readonly ServiceRequestState[] = [
      "submitted", "assessment", "quoted", "awaiting_deposit", "received", "in_progress",
      "quality_check", "ready", "returned", "completed", "cancelled",
    ];
    const adjacent: readonly (readonly [ServiceRequestState, ServiceRequestState])[] = [
      ["submitted", "assessment"], ["assessment", "quoted"], ["quoted", "awaiting_deposit"],
      ["awaiting_deposit", "received"], ["received", "in_progress"], ["in_progress", "quality_check"],
      ["quality_check", "ready"], ["ready", "returned"], ["returned", "completed"],
    ];
    const cancellable = states
      .filter((state) => state !== "completed" && state !== "cancelled")
      .map((state) => [state, "cancelled"] as const);
    expectTransitionMatrix(states, canTransitionServiceRequest, [...adjacent, ...cancellable]);
  });
});

describe("opaque references", () => {
  it("constructs validated request and generic domain references", () => {
    expect(asRequestId("req_01JABCDEF23456789XYZ")).toBe("req_01JABCDEF23456789XYZ");
    expect(asOpaqueReference<"order">("ord-2026-0001")).toBe("ord-2026-0001");
    expect(isRequestId("req_01JABCDEF23456789XYZ")).toBe(true);
    expect(isOpaqueReference("ord-2026-0001")).toBe(true);
  });

  it.each(["", " has-space", "../secret", "x".repeat(129)])("rejects unsafe reference %j", (value) => {
    expect(isRequestId(value)).toBe(false);
    expect(isOpaqueReference(value)).toBe(false);
    expect(() => asRequestId(value)).toThrow(TypeError);
  });
});
