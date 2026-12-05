---
title: Users, ownership and verification
repository: shared
chapter: implementation
order: 160
files:
  - src/schemas/models/ownership-verification-point.schema.ts
  - src/schemas/models/ownership-verification-result.schema.ts
  - src/schemas/models/ownership.schema.ts
  - src/schemas/models/signature.schema.ts
  - src/schemas/models/user-role.schema.ts
  - src/schemas/models/user-status.schema.ts
  - src/schemas/models/user.schema.ts
  - src/schemas/routes/account/delete-account.schema.ts
  - src/schemas/routes/assign/assign-cancel.schema.ts
  - src/schemas/routes/assign/assign-root.schema.ts
  - src/schemas/routes/verify/verify-root.schema.ts
  - src/types/ownership-verification.types.ts
  - src/types/ownership.types.ts
  - src/types/signature.types.ts
  - src/types/user.types.ts
related:
  - shared/src/schemas/documentation.md
  - shared/src/transformers/documentation.md
---

# Users, ownership and verification

## What was done

This module describes who owns a garden and how that can be checked. It contains the
records of a user, a signature and an ownership, the result of a verification, and the
requests for assigning a garden, verifying an ownership and deleting an account.

## How it works

Three records connect a user to a garden:

| Record        | What it confirms                                       | Contents                                                                             |
| ------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Visualisation | The garden data is complete and unchanged              | The garden data. Its ID is a hash of the data, made with a secret key (HMAC-SHA256). |
| Signature     | The garden belongs to one unique value                 | The unique value, the ID of the garden, and a proof                                  |
| Ownership     | The unique value, and so the garden, belongs to a user | The ID of the user, the ID of the signature, and a proof                             |

A proof is a digital signature. The server creates it with a secret key, and the matching
public key can check it. If someone changes a record in the database, its proof no longer
matches.

The verification checks seven points: that the user, ownership, signature and garden exist,
that both proofs are valid, and that the garden still matches its ID. Each point has one of
three results:

- `success`: the check passed.
- `failed`: the check did not pass.
- `blocked`: the check could not run, because something it needs is missing.

The verification request has no body: the server always checks the signed-in user, so
nobody can check someone else's account. The response also gives the share of successful
points as a percentage.

A user has a role, `admin` or `user`, and a status, `active`, `suspended`, `inactive` or
`deleted`. To delete an account, the client must send the word `DELETE`.

## Why it was done this way

Ownership in this project has no material form, so it is only worth something if it can be
proven. The records and proofs let the application show the owner that the garden is theirs
and that nobody has changed it.

| Decision                                                        | Reason                                                                                                                                             |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| The visualisation, signature and ownership are separate records | Each has one purpose: the visualisation protects the data, the signature ties it to a unique value, and the ownership ties that value to a person. |
| The ownership does not contain the garden                       | A garden could be transferred to another person by replacing the ownership, without touching the garden or its signature.                          |
| Seven results instead of one yes or no                          | The owner sees exactly what was checked, and a failed check is easier to investigate.                                                              |
| `blocked` is different from `failed`                            | One missing record does not look like several separate problems.                                                                                   |
| The user must confirm with the word `DELETE`                    | An account and its garden cannot be deleted by a single accidental click.                                                                          |
| Deleting an account deletes its garden too                      | A garden belongs to one person, so it has no meaning without its owner.                                                                            |

## Connections

- **Uses:** the common contracts and IDs.
- **Used by:** the server's ownership, signature, verification and account deletion services,
  and the client's garden assignment, verification and account pages.

## Limits

- The proofs depend on the server's secret key. Anyone who obtained it could create valid proofs.
- Nothing in the application sets the statuses `inactive` and `deleted` yet. Deleting an
  account removes the user record completely.
- The records support transferring a garden, but the application does not offer it yet.
- Verification confirms the records of this application only. It is not a legal proof of
  ownership.
