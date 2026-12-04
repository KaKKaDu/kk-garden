import type { FromZod } from './common.types.js';
import type { ProfileSchema } from '../schemas/index.js';

export type Profile = FromZod<typeof ProfileSchema>;
