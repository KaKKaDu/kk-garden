import { z } from 'zod';
import type { FromZod } from '../../../types/common.types.js';
import { OwnershipVerificationResultSchema } from '../../models/ownership-verification-result.schema.js';

export const VerifyRootResponseSchema = z.object({
  success: z.boolean(),
  percentage: z.number().int().min(0).max(100),
  data: OwnershipVerificationResultSchema,
});

export type VerifyRootResponse = FromZod<typeof VerifyRootResponseSchema>;
