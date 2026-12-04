---
title: Garden data and its conversion
repository: shared
chapter: implementation
order: 150
files:
  - src/transformers/
  - src/schemas/models/garden-draw-data-dto.schema.ts
  - src/schemas/models/grid-drawer-element.schema.ts
  - src/schemas/models/sprite-data-dto.schema.ts
  - src/schemas/models/visualisation-dto.schema.ts
  - src/schemas/models/visualisation-pending-dto.schema.ts
  - src/schemas/routes/generate/generate-root.schema.ts
  - src/types/grid-drawer.types.ts
  - src/types/path.types.ts
  - src/types/transformer.types.ts
  - src/types/visualisation-pending.types.ts
  - src/types/visualisation.types.ts
related:
  - shared/src/spritesheet-set/documentation.md
  - shared/src/constants/documentation.md
---

# Garden data and its conversion

## What was done

This module defines what a garden is as data, and converts it between two forms. In the
code, a garden contains animated sprite objects. In the database and in messages between
the server and the client, it is plain data.

The module also describes the request for new gardens and the response to it.

## How it works

A garden, called a visualisation in the code, has two parts:

| Part           | Contents                                                                 |
| -------------- | ------------------------------------------------------------------------ |
| `staticData`   | Ground, paths, decorations and stones, each with its cell and its sprite |
| `animatedData` | Trees and bushes, and the spritesheet sets that contain their frames     |

1. The server generates a garden and `gardenDrawDataTransformer.toDto` turns it into plain
   data.
2. The server saves the result as a pending garden, which is deleted after 72 hours, and
   sends it to the client. One request creates between 1 and 10 gardens, 3 by default.
3. When the garden is drawn or checked, `gardenDrawDataTransformer.fromDto` rebuilds the
   animated sprites from the plain data.
4. The server also uses `fromDto` before it calculates the ID of a garden. The ID comes from
   the content of the garden, so two identical gardens would get the same ID and the second
   one is refused.

Every converter extends the `Transformer` class, which requires both `toDto` and `fromDto`.

## Why it was done this way

The thesis promises that each garden is unique and cannot be copied to another user. That
is only possible if a garden has one exact description, which can be saved, compared and
checked. The plain form is this description.

| Decision                                            | Reason                                                                             |
| --------------------------------------------------- | ---------------------------------------------------------------------------------- |
| A garden is plain data outside the code             | Objects with methods cannot be saved in the database or sent over the network.     |
| Frames are stored once for each kind of sprite      | Ten identical trees share one set of frames, so the data stays small.              |
| The garden carries the frames it needs              | It can be drawn without looking up the current sprites, even if they change later. |
| The same converter is used by the server and client | The garden the user sees is the one that the server saved and checked.             |
| Several gardens are offered at once                 | The user chooses a garden they like instead of receiving a single random one.      |

## Connections

- **Uses:** the sprites and the simulation constants.
- **Used by:** the server's garden generation, the database models, the calculation of garden
  IDs, and the client's `GardenVisualisation` component.

## Limits

- If the frames of a tree or a bush are missing from the data, `fromDto` leaves that object
  out without reporting an error.
- The data describes positions inside the spritesheet images. If an image is rearranged,
  saved gardens would be drawn incorrectly.
