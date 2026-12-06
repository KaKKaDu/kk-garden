import { z } from 'zod';
import {
  PROFILE_AVATAR_CONTENT_TYPES,
  PROFILE_AVATAR_MAX_BYTE_SIZE,
} from '../../../constants/profile-rules.js';
import type { FromZod } from '../../../types/common.types.js';
import { ProfileAvatarUploadIdSchema } from '../../models/id.schemas.js';

export const ProfileAvatarUploadRequestSchema = z
  .object({
    contentType: z.enum(PROFILE_AVATAR_CONTENT_TYPES),
    byteSize: z.number().int().positive().max(PROFILE_AVATAR_MAX_BYTE_SIZE),
  })
  .strict();

export const ProfileAvatarUploadResponseSchema = z
  .object({
    uploadId: ProfileAvatarUploadIdSchema,
    uploadUrl: z.url(),
    expiresAt: z.iso.datetime(),
  })
  .strict();

export type ProfileAvatarUploadRequest = FromZod<
  typeof ProfileAvatarUploadRequestSchema
>;
export type ProfileAvatarUploadResponse = FromZod<
  typeof ProfileAvatarUploadResponseSchema
>;
