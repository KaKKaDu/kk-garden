import { z } from 'zod';
import { addMongoId } from './common.schemas.js';
import { UserIdSchema } from './id.schemas.js';

export const GardenShareGrantSchema = z
  .object({
    viewerId: UserIdSchema,
    ownerId: UserIdSchema,
    grantedAt: z.string().or(z.date()),
  })
  .extend(addMongoId('string'));
