---
title: Common contracts and IDs
repository: shared
chapter: implementation
order: 120
files:
  - src/schemas/index.ts
  - src/schemas/models/common.schemas.ts
  - src/schemas/models/id.schemas.ts
  - src/types/index.ts
  - src/types/common.types.ts
  - src/types/id.types.ts
related:
  - shared/src/errors/documentation.md
---

# Common contracts and IDs

## What was done

Data that crosses the border between the server and the client is described once,
as a Zod schema in the shared package. This module holds the parts that all other
schemas are built from: coordinates, sizes, grid cells and the IDs of every kind
of record. It also holds the two lists of everything the package offers, one for
schemas and one for types.

## How it works

1. A schema describes the data and checks it while the application runs.
2. `FromZod` derives the TypeScript type from that schema, so the type is never
   written by hand.
3. Each kind of record has its own ID schema, such as `UserIdSchema` or
   `OwnershipIdSchema`. Every ID must contain at least one character, so an empty
   ID fails early with a validation error. Other schemas refer to these instead
   of repeating the rule.
4. `addId` and `addMongoId` add an `id` or a database `_id` field to a schema.
5. `src/schemas/index.ts` and `src/types/index.ts` decide what other repositories
   may import.

The server checks incoming requests with these schemas, and the client checks the
responses it receives.

## Why it was done this way

The server generates and stores the gardens, and the client draws them. Both must
agree on every coordinate, or a garden would look different from the one that was
saved and signed. One description that both sides import removes that risk.

| Decision                                      | Reason                                                                                                                                                    |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Types are derived from schemas                | The check at run time and the type at compile time cannot disagree.                                                                                       |
| A separate schema for every ID                | A rule for one kind of ID can change in one place, and the code shows which record an ID belongs to.                                                      |
| `Nullable` covers both `null` and `undefined` | A missing value is handled the same way, whether it comes from the database or from an optional field.                                                    |
| Type files import schemas only as types       | Some schemas need values from the type files, such as the list of user roles. Importing in one direction only means the files can be loaded in any order. |

## Connections

- **Uses:** Zod.
- **Used by:** all other schemas in the package, the server's routes and database
  models, and the client's API repositories.

## Limits

- Most IDs are only checked to be text. An ID of one kind can be passed where
  another is expected, and TypeScript does not notice.
- A change to a contract reaches the server and the client only after the package
  is published and updated in both.
