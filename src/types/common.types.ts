import type { z } from 'zod';
import type {
  CellSchema,
  CoordinatesSchema,
  SizeMeasuresSchema,
} from '../schemas/index.js';

export const directions = ['top', 'right', 'bottom', 'left'] as const;

export type Nullable<T> = T | null | undefined;

export type FromZod<ZodSchema extends z.ZodType> = z.infer<ZodSchema>;

export type Coordinates = FromZod<typeof CoordinatesSchema>;

export type SizeMeasures = FromZod<typeof SizeMeasuresSchema>;

export type Cell = FromZod<typeof CellSchema>;

export type Direction = (typeof directions)[number];

export type Move = Direction | 'straight' | 'back';

export type WithDensity<T> = T & { density?: number };

export type WithId<T> = T & { id: string };
