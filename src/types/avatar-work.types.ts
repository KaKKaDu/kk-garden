import type { FromZod } from './common.types.js';
import type {
  AvatarCleanupJobSchema,
  AvatarCleanupTargetSchema,
  AvatarWorkClaimSchema,
  AvatarWorkFailureSchema,
  ProfileAvatarUploadResultSchema,
  ProfileAvatarUploadSessionSchema,
} from '../schemas/index.js';

export type AvatarWorkClaim = FromZod<typeof AvatarWorkClaimSchema>;
export type AvatarWorkFailure = FromZod<typeof AvatarWorkFailureSchema>;
export type ProfileAvatarUploadResult = FromZod<
  typeof ProfileAvatarUploadResultSchema
>;
export type ProfileAvatarUploadSession = FromZod<
  typeof ProfileAvatarUploadSessionSchema
>;
export type AvatarCleanupTarget = FromZod<typeof AvatarCleanupTargetSchema>;
export type AvatarCleanupJob = FromZod<typeof AvatarCleanupJobSchema>;
