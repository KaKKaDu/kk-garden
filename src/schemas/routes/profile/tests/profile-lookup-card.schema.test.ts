import { describe, expect, it } from '@jest/globals';
import {
  ProfileLookupCardRequestSchema,
  ProfileLookupCardResponseSchema,
} from '../profile-lookup-card.schema.js';

describe('profile lookup card schemas', () => {
  it('accepts a code in any case and returns it in capitals', () => {
    expect(
      ProfileLookupCardRequestSchema.parse({ lookupCode: 'abcdefghjkmnpqrs' })
    ).toEqual({
      lookupCode: 'ABCDEFGHJKMNPQRS',
    });
  });

  it('rejects a code of the wrong length', () => {
    expect(
      ProfileLookupCardRequestSchema.safeParse({ lookupCode: 'ABC' }).success
    ).toBe(false);
  });

  it('answers with only the name and the picture', () => {
    expect(
      ProfileLookupCardResponseSchema.safeParse({
        displayName: 'Kira',
        avatar: null,
      }).success
    ).toBe(true);
    expect(
      ProfileLookupCardResponseSchema.safeParse({
        displayName: 'Kira',
        avatar: null,
        bio: 'x',
      }).success
    ).toBe(false);
  });
});
