import { z } from 'zod';
import { addMongoId } from './common.schemas.js';
import { UserIdSchema } from './id.schemas.js';

export const GardenShareRequestSchema = z
  .object({
    requesterId: UserIdSchema,
    ownerId: UserIdSchema,
    createdAt: z.string().or(z.date()),
  })
  .extend(addMongoId('string'));
