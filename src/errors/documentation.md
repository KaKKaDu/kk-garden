---
title: Errors and operation results
repository: shared
chapter: implementation
order: 110
files:
  - src/errors/
  - src/schemas/errors/error.schema.ts
  - src/types/error.types.ts
related: []
---

# Errors and operation results

## What was done

Every operation in the system reports its outcome in the same form: either
success with data, or failure with a list of errors. The module defines that
form, the error class behind it, and the function that turns any thrown value
into it. It also defines the error response that the HTTP API returns.

The server and the client import the same definitions from the published
package, so a failure keeps its meaning from the database to the screen.

## How it works

1. An operation returns `SuccessDataAny<T>`. On success it holds `data`. On
   failure it must hold `errors`, and TypeScript rejects a failed result without
   them.
2. If something throws, the operation passes the thrown value to `handleError`.
3. `handleError` keeps an existing `AppError` as it is. For any other value it
   creates an `AppError` with a message and an HTTP status. The status comes from
   the value's `status`, `statusCode` or `code` field when that field is a number
   from 400 to 599. Otherwise it is 500. A value that cannot be written as JSON,
   such as an object that refers to itself, is written as plain text instead, so
   `handleError` itself never throws.
4. The caller checks `success` before it uses the data.
5. At the HTTP boundary, the server turns a failed result into an
   `ErrorResponse` with a status code, a message and an optional context.
   `ErrorSchema` describes this shape, and the project's own API routes declare it for their
   4xx and 5xx responses.

## Why it was done this way

A garden belongs to one person and is backed by cryptographic proofs, so a
failed step must never pass as a successful one. Returning the outcome as data
makes the failure visible in the type of every call. With exceptions alone, a
caller could forget to handle a failure and the compiler would not notice.

| Decision                                | Reason                                                                                              |
| --------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Results are returned, not thrown        | The compiler reminds the caller that the operation can fail.                                        |
| One `handleError` for all thrown values | Errors from the database, the authentication library and the project's own code end up in one form. |
| `AppError` carries an HTTP status       | The place that knows the cause chooses the status, and the routes only pass it on.                  |
| The module lives in the shared package  | The server and the client use one definition of a failure.                                          |

## Connections

- **Uses:** Zod, for the error response schema.
- **Used by the server:** repositories and services return these results,
  `MongoService` wraps database work in them, and `HandleRouteError` turns them
  into HTTP responses. Transactions throw when a step fails, which rolls the
  whole transaction back.
- **Used by the client:** API repositories return the same results, and hooks
  show their messages to the user.

## Limits

- The message of an unexpected error is sent to the client as it is. There is no
  separate text for users and for developers.
- Messages are in English only and have no error codes, so the client cannot
  translate them.
- `AppError` can tell client errors from server errors (`isClient`, `isServer`),
  but the application does not use this yet.
