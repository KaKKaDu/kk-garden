import { z } from 'zod';

export const paginationQueryShape = {
  page: z.coerce.number().int().min(1).max(Number.MAX_SAFE_INTEGER).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(50),
};

export const paginationResponseShape = {
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1).max(50),
  hasNextPage: z.boolean(),
};

export const refinePaginationOffset = (
  { page, pageSize }: { page: number; pageSize: number },
  context: z.RefinementCtx
): void => {
  if (!Number.isSafeInteger((page - 1) * pageSize)) {
    context.addIssue({
      code: 'custom',
      message: 'Pagination offset exceeds the safe integer range',
      path: ['page'],
    });
  }
};
