import { z } from 'zod';
import type { FromZod } from '../../../types/common.types.js';
import {
  GardenPaymentInvitationStatusSchema,
  GardenPaymentRecipientEmailSchema,
  GardenPaymentStateSchema,
  GardenPaymentTimestampSchema,
} from '../../models/garden-payment.schema.js';
import { GardenPaymentIdSchema } from '../../models/id.schemas.js';

export const CreateGardenGiftPaymentRequestSchema = z
  .object({
    recipientEmail: GardenPaymentRecipientEmailSchema,
  })
  .strict();

export const GardenGiftHistoryQuerySchema = z
  .object({
    page: z.coerce
      .number()
      .int()
      .min(1)
      .max(Number.MAX_SAFE_INTEGER)
      .default(1),
    pageSize: z.coerce.number().int().min(1).max(50).default(50),
  })
  .strict()
  .superRefine(({ page, pageSize }, context): void => {
    if (!Number.isSafeInteger((page - 1) * pageSize)) {
      context.addIssue({
        code: 'custom',
        message: 'Pagination offset exceeds the safe integer range',
        path: ['page'],
      });
    }
  });

export const GardenGiftHistoryItemSchema = z
  .object({
    paymentId: GardenPaymentIdSchema,
    recipientEmail: GardenPaymentRecipientEmailSchema,
    state: GardenPaymentStateSchema,
    invitationEmailStatus: GardenPaymentInvitationStatusSchema,
    createdAt: GardenPaymentTimestampSchema,
    paidAt: GardenPaymentTimestampSchema.nullable(),
  })
  .strict();

export const GardenGiftHistoryResponseSchema = z
  .object({
    items: z.array(GardenGiftHistoryItemSchema),
    page: z.number().int().min(1),
    pageSize: z.number().int().min(1).max(50),
    hasNextPage: z.boolean(),
  })
  .strict();

export type CreateGardenGiftPaymentRequest = FromZod<
  typeof CreateGardenGiftPaymentRequestSchema
>;
export type GardenGiftHistoryQuery = FromZod<
  typeof GardenGiftHistoryQuerySchema
>;
export type GardenGiftHistoryItem = FromZod<typeof GardenGiftHistoryItemSchema>;
export type GardenGiftHistoryResponse = FromZod<
  typeof GardenGiftHistoryResponseSchema
>;
