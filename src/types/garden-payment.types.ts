import type { FromZod } from './common.types.js';
import type {
  GardenPaymentInvitationStatusSchema,
  GardenPaymentProviderKindSchema,
  GardenPaymentRecipientEmailSchema,
  GardenPaymentSchema,
  GardenPaymentStateSchema,
} from '../schemas/index.js';

export type GardenPayment = FromZod<typeof GardenPaymentSchema>;
export type GardenPaymentState = FromZod<typeof GardenPaymentStateSchema>;
export type GardenPaymentInvitationStatus = FromZod<
  typeof GardenPaymentInvitationStatusSchema
>;
export type GardenPaymentProviderKind = FromZod<
  typeof GardenPaymentProviderKindSchema
>;
export type GardenPaymentRecipientEmail = FromZod<
  typeof GardenPaymentRecipientEmailSchema
>;
