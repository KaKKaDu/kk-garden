import type { FromZod } from './common.types.js';
import type { OwnershipSchema } from '../schemas/index.js';

export type Ownership = FromZod<typeof OwnershipSchema>;
