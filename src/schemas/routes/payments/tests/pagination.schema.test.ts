import { describe, expect, it } from '@jest/globals';
import { z } from 'zod';
import {
  paginationQueryShape,
  paginationResponseShape,
  refinePaginationOffset,
} from '../../../models/pagination.schema.js';

const QuerySchema = z
  .object(paginationQueryShape)
  .superRefine(refinePaginationOffset);
const ResponseSchema = z.object(paginationResponseShape);

describe('pagination', () => {
  it('uses page 1 and 50 entries by default', () => {
    expect(QuerySchema.parse({})).toEqual({ page: 1, pageSize: 50 });
  });

  it('reads numbers from the query text', () => {
    expect(QuerySchema.parse({ page: '3', pageSize: '20' })).toEqual({
      page: 3,
      pageSize: 20,
    });
  });

  it('rejects page 0, page sizes over 50 and fractions', () => {
    expect(QuerySchema.safeParse({ page: '0' }).success).toBe(false);
    expect(QuerySchema.safeParse({ pageSize: '51' }).success).toBe(false);
    expect(QuerySchema.safeParse({ page: '1.5' }).success).toBe(false);
  });

  it('rejects a page so far that the offset is not a safe number', () => {
    const result = QuerySchema.safeParse({
      page: String(Number.MAX_SAFE_INTEGER),
      pageSize: '50',
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(['page']);
  });

  it('accepts a response page with the next-page flag', () => {
    expect(
      ResponseSchema.safeParse({ page: 1, pageSize: 50, hasNextPage: false })
        .success
    ).toBe(true);
    expect(ResponseSchema.safeParse({ page: 1, pageSize: 50 }).success).toBe(
      false
    );
  });
});
