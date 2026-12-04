import { z } from 'zod';
import type { FromZod } from '../../../types/common.types.js';
import {
  GardenPaymentInvitationStatusSchema,
  GardenPaymentRecipientEmailSchema,
  GardenPaymentStateSchema,
  GardenPaymentTimestampSchema,
} from '../../models/garden-payment.schema.js';
import { GardenPaymentIdSchema } from '../../models/id.schemas.js';
import {
  paginationQueryShape,
  paginationResponseShape,
  refinePaginationOffset,
} from '../../models/pagination.schema.js';

export const CreateGardenGiftPaymentRequestSchema = z
  .object({
    recipientEmail: GardenPaymentRecipientEmailSchema,
  })
  .strict();

export const GardenGiftHistoryQuerySchema = z
  .object({
    ...paginationQueryShape,
  })
  .strict()
  .superRefine(refinePaginationOffset);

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
    ...paginationResponseShape,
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
