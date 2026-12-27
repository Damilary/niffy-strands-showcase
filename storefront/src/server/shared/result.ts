export type UUID = string & { readonly __brand: "UUID" };
export type OpaqueReference<Kind extends string = string> = string & {
  readonly __reference: Kind;
};
export type RequestId = OpaqueReference<"request">;

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
// Public correlation/domain references only: conservative printable syntax, 1-128 chars.
const REFERENCE_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;

export function isUuid(value: unknown): value is UUID {
  return typeof value === "string" && UUID_PATTERN.test(value);
}

export function asUuid(value: string): UUID {
  if (!isUuid(value)) throw new TypeError("value must be a valid UUID");
  return value as UUID;
}

export function isOpaqueReference<Kind extends string = string>(value: unknown): value is OpaqueReference<Kind> {
  return typeof value === "string" && REFERENCE_PATTERN.test(value);
}

export function asOpaqueReference<Kind extends string>(value: string): OpaqueReference<Kind> {
  if (!isOpaqueReference<Kind>(value)) {
    throw new TypeError("reference must be 1-128 characters using letters, digits, dot, underscore, or hyphen");
  }
  return value;
}

export function isRequestId(value: unknown): value is RequestId {
  return isOpaqueReference<"request">(value);
}

export function asRequestId(value: string): RequestId {
  return asOpaqueReference<"request">(value);
}

export interface PublicValidationDetails {
  readonly fieldErrors: Readonly<Record<string, readonly string[]>>;
}

export interface ApiError {
  readonly code: string;
  readonly message: string;
  readonly details?: PublicValidationDetails;
}

export interface ApiSuccess<T> {
  readonly data: T;
  readonly requestId: RequestId;
  readonly error: null;
}

export interface ApiFailure {
  readonly data: null;
  readonly requestId: RequestId;
  readonly error: ApiError;
}

export type ApiResult<T> = ApiSuccess<T> | ApiFailure;

export function apiSuccess<T>(data: T, requestId: RequestId): ApiSuccess<T> {
  return { data, requestId, error: null };
}

export function apiFailure(error: ApiError, requestId: RequestId): ApiFailure {
  return { data: null, requestId, error };
}
