import { z } from 'zod';

export const GridDrawerElementIdSchema = z.string().min(1);

export const SignatureIdSchema = z.string().min(1);

export const VisualisationIdSchema = z.string().min(1);

export const VisualisationPendingIdSchema = z.string().min(1);

export const ProfileAvatarUploadIdSchema = z.string().min(1);

export const AvatarCleanupJobIdSchema = z.string().min(1);

export const UserIdSchema = z.string().min(1);

export const OwnershipIdSchema = z.string().min(1);

export const GardenPaymentIdSchema = z.string().min(1);

export const GardenShareRequestIdSchema = z.string().min(1);

export const GardenShareGrantIdSchema = z.string().min(1);
