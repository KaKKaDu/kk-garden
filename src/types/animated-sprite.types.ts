import type { AnimatedSprite } from '../spritesheet-set/index.js';
import type {
  Cell,
  Coordinates,
  FromZod,
  WithDensity,
} from './common.types.js';
import type {
  AnimatedSpriteDtoSchema,
  SpriteDataDtoSchema,
} from '../schemas/index.js';

export type AnimatedSpriteData<Tile extends string = string> = WithDensity<{
  sprite: AnimatedSprite<Tile>;
}>;

export type AnimatedSpriteSetObject<
  Sprite extends string = string,
  Tile extends string = string,
> = Record<Sprite, AnimatedSpriteData<Tile>>;

export type AnimatedSpriteSetInit<
  Sprite extends string = string,
  Tile extends string = string,
> = {
  animatedSpriteMap: AnimatedSpriteSetObject<Sprite, Tile>;
};

export type SpriteData = {
  sprite: AnimatedSprite<string>;
  cell: Cell;
  coordinates?: Coordinates;
};

export type AnimatedSpriteDto = FromZod<typeof AnimatedSpriteDtoSchema>;
export type SpriteDataDto = FromZod<typeof SpriteDataDtoSchema>;
