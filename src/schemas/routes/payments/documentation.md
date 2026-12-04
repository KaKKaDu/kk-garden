---
title: Payments and garden sharing
repository: shared
chapter: implementation
order: 180
files:
  - src/schemas/models/garden-payment.schema.ts
  - src/schemas/models/garden-share-grant.schema.ts
  - src/schemas/models/garden-share-request.schema.ts
  - src/schemas/models/pagination.schema.ts
  - src/schemas/routes/garden/garden-view.schema.ts
  - src/schemas/routes/payments/
  - src/schemas/routes/sharing/garden-sharing.schema.ts
  - src/types/garden-payment.types.ts
  - src/types/garden-sharing.types.ts
related:
  - shared/src/schemas/routes/profile/documentation.md
  - shared/src/schemas/routes/verify/documentation.md
---

# Payments and garden sharing

## What was done

This module describes two ways in which people get to a garden. A payment gives a person the right to
receive a garden, and sharing lets a person see the garden of someone else.

## How it works

**Payment.** Each payment has a recipient, and it is either the payer's own or a gift to someone
else's email address.

| State            | Meaning                                                               |
| ---------------- | --------------------------------------------------------------------- |
| `pending`        | Created, waiting for confirmation                                     |
| `paid`           | Confirmed                                                             |
| `failed`         | Not completed                                                         |
| `refunded`       | The money was returned                                                |
| `garden_deleted` | The gifted garden was used, then deleted with the recipient's account |

A garden can be assigned to a user only if there is a paid payment that has not been used yet. When
the garden is assigned, the payment is linked to it, so it cannot be used again. For a gift, the
recipient can also get an invitation email, and the payment records whether it was sent.

**Sharing.** A person finds another user with their lookup code and asks to see their garden. The owner
accepts or declines. An accepted request becomes a grant, which lets that person view the garden until
the owner removes it.

Long lists, such as gifts and shared gardens, are sent in pages of up to 50 items. The rule for pages
is written once, in `pagination.schema.ts`.

## Why it was done this way

A garden is a private place, so nobody should see it without the owner's consent. At the same time, a
personal place becomes more meaningful when it can be given as a present or shown to a friend.

| Decision                                       | Reason                                                                                           |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| A payment belongs to a person, not to a garden | The payment exists before the garden does, and the user can still choose which garden they want. |
| A gift is sent to an email address             | The recipient does not need to have an account yet.                                              |
| Access starts with a request                   | The owner decides who can see the garden.                                                        |
| A lookup code is needed to send a request      | People cannot be found by browsing a list of users.                                              |
| The request and the grant are separate records | A pending question and an actual permission cannot be confused.                                  |
| The payment provider is stored as a name       | Another provider can be added without changing the structure of a payment.                       |

## Connections

- **Uses:** the common contracts and IDs, the profile data, and the garden data.
- **Used by:** the server's payment, gift and sharing services and routes, and the client's payment, gift
  and sharing pages.

## Limits

- Payments can currently be confirmed only with a test provider. No real payment provider is connected.
- A list page holds at most 50 items.
- A used gift is never given back. When its recipient deletes their account, the gift becomes
  `garden_deleted` and can never be claimed again, even by a new account with the same email. It is no
  longer counted as paid, so that email can get a new garden only through a new payment. The gift stays
  in the giver's gift history. An unused gift stays available for that email.
