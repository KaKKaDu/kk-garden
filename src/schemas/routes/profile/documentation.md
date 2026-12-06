---
title: Profiles and avatars
repository: shared
chapter: implementation
order: 170
files:
  - src/constants/profile-palette.ts
  - src/constants/profile-rules.ts
  - src/schemas/models/avatar-cleanup-job.schema.ts
  - src/schemas/models/avatar-work.schema.ts
  - src/schemas/models/profile-accent-projection.schema.ts
  - src/schemas/models/profile-avatar-delivery.schema.ts
  - src/schemas/models/profile-avatar-upload-session.schema.ts
  - src/schemas/models/profile.schema.ts
  - src/schemas/routes/profile/
  - src/types/avatar-work.types.ts
  - src/types/profile.types.ts
related:
  - shared/src/schemas/documentation.md
---

# Profiles and avatars

## What was done

A user can have a profile with a display name, a short text about themselves, an accent colour,
a picture (avatar) and a lookup code that other users can find them by. This module describes
this data, the requests that change it and the steps of an avatar upload. It also calculates the
colours that go with the accent colour.

## How it works

**Profile.** A display name has 1 to 40 characters and a text has up to 280. A lookup code has
16 characters and leaves out letters and digits that are easy to confuse, such as O and 0.
The code length and the allowed avatar types and size are exported from
`@kk-garden/shared/constants` as `PROFILE_LOOKUP_CODE_LENGTH`, `PROFILE_AVATAR_CONTENT_TYPES` and
`PROFILE_AVATAR_MAX_BYTE_SIZE`. The schemas are built from them, so the client can use the same
values for its fields and hints.

**Accent colour.** `createProfilePalette` takes one colour and returns a set of colours that can be
used together. If the accent is too light to read on white, the function darkens it until the
contrast reaches 4.5 for text and 3 for borders.

**Avatar upload.** The picture does not pass through the server on its way in:

1. The client asks for an upload. The server checks the type (JPEG, PNG or WebP) and the size (up to
   5 MB), and returns an address that works for 15 minutes.
2. The client sends the picture straight to the file storage.
3. The client asks the server to finish. The server checks the picture, converts it to WebP of
   at most 512 × 512 pixels and saves the result.
4. The server returns a temporary address for showing the avatar, which works for 12 hours.

An upload is always in one of five states:

| State        | Meaning                                         |
| ------------ | ----------------------------------------------- |
| `pending`    | Waiting for the picture or for a new attempt    |
| `processing` | One server process is working on it             |
| `completed`  | The avatar is saved                             |
| `rejected`   | The picture was refused, for example as invalid |
| `expired`    | The time for uploading ran out                  |

Files that are no longer needed are removed by a cleanup job, which has similar states.

## Why it was done this way

A garden is meant to be a personal place, and a profile lets its owner give it a personal look.
Profiles and pictures are also where the application accepts content from users, so the rules
are strict.

| Decision                                                | Reason                                                                                       |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Colours are calculated from one accent                  | The user can choose any colour, and text stays readable.                                     |
| The palette is in the shared package                    | Emails are made on the server and pages on the client, and both use the same default colour. |
| The picture is sent straight to the storage             | The server does not have to receive large files.                                             |
| The picture is converted before it is used              | Only a checked picture of a known size and format is shown to other users.                   |
| An upload has states, and each state has its own fields | An upload cannot be in an impossible state, such as completed without a result.              |
| Times are checked against each other                    | A record with an impossible order, such as finished before it was created, is refused.       |

## Connections

- **Uses:** the common contracts and IDs.
- **Used by:** the server's profile, lookup and avatar services and its emails, and the client's
  profile pages and accent theme.

## Limits

- The accent colours are only checked on a white background, so a dark theme would need its own
  calculation.
- A lookup code is meant to be shared, so anyone who has it can see the user's name and avatar.
