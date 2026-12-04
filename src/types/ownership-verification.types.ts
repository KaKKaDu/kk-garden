import type { FromZod } from './common.types.js';
import type {
  OwnershipVerificationPointSchema,
  OwnershipVerificationResultSchema,
} from '../schemas/index.js';

export const ownershipVerificationStatuses = [
  'success',
  'failed',
  'blocked',
] as const;

export type OwnershipVerificationStatus =
  (typeof ownershipVerificationStatuses)[number];

export type OwnershipVerificationPoint = FromZod<
  typeof OwnershipVerificationPointSchema
>;

export type OwnershipVerificationResult = FromZod<
  typeof OwnershipVerificationResultSchema
>;
