import {
  BushesAnimatedSpriteSet,
  TreesAnimatedSpriteSet,
} from '../../spritesheet-set/index.js';
import type {
  GardenDrawData,
  GridDrawerElement,
  SpriteData,
  WithId,
} from '../../types/index.js';

export const createTile = (
  id: string,
  row: number,
  column: number
): WithId<GridDrawerElement> => ({
  id,
  spritesheetPath: 'tiles-spritesheet',
  element: { x: 0, y: 0, width: 32, height: 32 },
  cell: { row, column },
  index: 0,
});

export const createTree = (row: number, column: number): SpriteData => ({
  sprite: TreesAnimatedSpriteSet.getRandomSprite().sprite,
  cell: { row, column },
  coordinates: { x: 4, y: -8 },
});

export const createBush = (row: number, column: number): SpriteData => ({
  sprite: BushesAnimatedSpriteSet.getRandomSprite().sprite,
  cell: { row, column },
});

export const createGardenDrawData = (): GardenDrawData => ({
  tile: [createTile('tile-1', 0, 0), createTile('tile-2', 0, 1)],
  stones: [createTile('stone-1', 1, 1)],
  trees: [createTree(2, 2), createTree(3, 3)],
  bushes: [createBush(4, 4)],
});
