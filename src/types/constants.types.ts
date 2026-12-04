import type { FromZod } from './common.types.js';
import type {
  GardenGridConstantsDtoSchema,
  GridConstantsDtoSchema,
} from '../schemas/index.js';

export type GridConstantsDto = FromZod<typeof GridConstantsDtoSchema>;
export type GardenGridConstantsDto = FromZod<
  typeof GardenGridConstantsDtoSchema
>;
