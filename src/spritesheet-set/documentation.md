---
title: Assets and sprites
repository: shared
chapter: implementation
order: 130
files:
  - src/assets/
  - src/spritesheet-set/
  - src/schemas/models/animated-sprite-dto.schema.ts
  - src/schemas/models/spritesheet-element.schema.ts
  - src/schemas/models/spritesheet-path.schema.ts
  - src/schemas/models/spritesheet-set-dto.schema.ts
  - src/schemas/models/spritesheet-sets-object.schema.ts
  - src/types/animated-sprite.types.ts
  - src/types/spritesheet-element.types.ts
related:
  - shared/src/schemas/documentation.md
---

# Assets and sprites

## What was done

Every garden is drawn from a small set of pixel art pictures. This module holds the
pictures and a catalogue that says what is in them: ground tiles, paths, grass and
flowers, stones, an animated tree and an animated bush.

The pictures are four PNG spritesheets. A spritesheet is one image that contains
many small drawings, called sprites.

| Spritesheet | Size in pixels | Contents                                       |
| ----------- | -------------- | ---------------------------------------------- |
| Tiles       | 1536 × 32      | One grass tile and 47 path tiles, each 32 × 32 |
| Decorations | 31 × 28        | 19 flowers and tufts of grass                  |
| Stones      | 56 × 32        | 2 stones                                       |
| Animation   | 100 × 136      | 2 frames of a tree and 2 frames of a bush      |

## How it works

1. A `SpritesheetSet` describes one spritesheet. It gives each sprite a name, its
   position and size in the image, and optionally a density.
2. The server builds a garden by choosing sprites from the sets. `densityPick`
   chooses at random, and a sprite with a higher density is chosen more often. Light
   green grass has density 100 and a white flower has 10, so most decorations
   are grass and only a few are flowers.
3. Paths are chosen by shape. `pathTilesDirections` lists which path tiles continue
   to the top, right, bottom and left, so the server can find a tile that joins its
   neighbours.
4. An `AnimatedSprite` names the frames to show and their speed. The tree and the
   bush both have two frames, shown at two frames per second.
5. The server stores and sends only the names, positions and sizes. The client finds
   the image with `getSpritesheetAsset` and draws the right part of it on a canvas.

`toDto` and `fromDto` turn the sets and animations into plain data and back, so they
can be saved in the database and sent to the client.

## Why it was done this way

The thesis is about owning a unique piece of digital space. The gardens therefore need
enough variety to differ from each other, while all of them look like parts of the
same world. A shared catalogue with random choice gives both.

| Decision                                     | Reason                                                                                                                                                |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spritesheets instead of separate images      | The browser loads four files instead of one file for every sprite.                                                                                    |
| The catalogue is in the shared package       | The server chooses the sprites and the client draws them. Both need the same names and positions.                                                     |
| A garden is stored as data, not as an image  | The data is small, can be signed and checked, and can be drawn at any time.                                                                           |
| Density is written next to each sprite       | The look of the gardens can be adjusted without changing the generator.                                                                               |
| Each image address is written out in full    | The client's build tool finds images by reading the code. An address put together while the application runs could lead to the wrong image.           |
| Path tiles 7 and 30 are not in the catalogue | Tile 7 is a path with a patch of grass in the middle, and tile 30 is a separate patch of stones that joins no neighbour. The generator needs neither. |

## Connections

- **Uses:** the coordinate and size schemas from the common contracts.
- **Used by:** the server's garden generators and the database model of a garden, and
  the client's canvas drawing.

## Limits

- There is one tree and one bush, so variety comes from their number and position.
- A new sprite reaches the server and the client only after the package is published
  and updated in both.
