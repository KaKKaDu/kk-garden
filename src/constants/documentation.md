---
title: Simulation constants
repository: shared
chapter: implementation
order: 140
files:
  - src/constants/decoration-constants.ts
  - src/constants/grid-constants.ts
  - src/constants/index.ts
  - src/constants/object-constants.ts
  - src/constants/path-constants.ts
  - src/schemas/models/garden-grid-constants-dto.schema.ts
  - src/schemas/models/grid-constants-dto.schema.ts
  - src/types/constants.types.ts
related:
  - shared/src/spritesheet-set/documentation.md
---

# Simulation constants

## What was done

A garden is generated at random, but within limits. This module defines the settings
that set those limits: the size of the grid, how long a path may be, how many trees
there are and how densely the ground is decorated. Each group of settings is a small
class.

## How it works

The server creates the settings once, in `generations-config.ts`, and passes them to
its generators.

| Class                 | What it controls                                                            | Values in use                                                                     |
| --------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `GridConstants`       | Size of a cell in pixels, and the number of columns and rows                | 17 × 17 cells of 32 pixels, and 8 × 8 cells of 68 pixels                          |
| `PathConstants`       | Number of paths, their length, and how readily they turn                    | 1 path of about 15 to 40 steps                                                    |
| `ObjectConstants`     | Number of trees, bushes or stones, and how they are spread                  | 10 to 16 trees, 8 to 14 bushes, 8 to 14 stones                                    |
| `DecorationConstants` | How often a cell has flowers and grass, how many, and the space around them | A quarter of the cells may have decorations, up to 2 each, with 6 pixels of space |

Both grids cover the same area of 544 × 544 pixels. The small grid is used for the
ground, paths, bushes and stones, and the large one for trees, which are 68 pixels wide.

Settings are divided into weights, which change the chances, and metrics, which are
fixed amounts.

Only the grid settings are sent to the client. `toDto` turns them into plain data and
`fromDto` restores them, so the client knows where each cell is on its canvas.

## Why it was done this way

Every garden should be different, but also pleasant to look at and recognisable as part
of the same world. Random choice gives the difference, and the limits keep a garden from
being empty, overcrowded or crossed by an endless path.

| Decision                                  | Reason                                                                                              |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Settings are separate from the generators | The look of the gardens can be adjusted in one file, without touching the algorithms.               |
| Two grids over the same area              | A tree takes more than four small cells. A grid of its own keeps trees from overlapping each other. |
| The grid is sent together with the garden | The client draws the garden on exactly the grid it was generated for.                               |
| Values can be read but not changed        | A generator cannot change the settings that the next garden will use.                               |

## Connections

- **Uses:** the common contracts, for the plain form of the grid.
- **Used by:** the server's garden generators, the server's responses that contain a
  garden, and the client's canvas drawing.

## Limits

- The settings are the same for every garden, and users cannot change them.
- `diversity` is not used yet. It is kept for when there are more kinds of trees, bushes and
  stones to choose from.
- A higher `grouping` value spreads objects further apart, although the name suggests the
  opposite.
