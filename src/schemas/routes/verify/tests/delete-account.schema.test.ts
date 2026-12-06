import { describe, expect, it } from '@jest/globals';
import {
  DeleteAccountRequestSchema,
  DeleteAccountResponseSchema,
} from '../../account/delete-account.schema.js';

describe('delete account schemas', () => {
  it('accepts the confirmation word DELETE', () => {
    expect(
      DeleteAccountRequestSchema.parse({ confirmation: 'DELETE' })
    ).toEqual({
      confirmation: 'DELETE',
    });
  });

  it('rejects any other confirmation, including lower case', () => {
    expect(
      DeleteAccountRequestSchema.safeParse({ confirmation: 'delete' }).success
    ).toBe(false);
    expect(
      DeleteAccountRequestSchema.safeParse({ confirmation: '' }).success
    ).toBe(false);
  });

  it('rejects extra fields in the request', () => {
    expect(
      DeleteAccountRequestSchema.safeParse({
        confirmation: 'DELETE',
        userId: 'u2',
      }).success
    ).toBe(false);
  });

  it('accepts only a successful answer', () => {
    expect(
      DeleteAccountResponseSchema.safeParse({ success: true }).success
    ).toBe(true);
    expect(
      DeleteAccountResponseSchema.safeParse({ success: false }).success
    ).toBe(false);
  });
});
