import { describe, expect, it } from '@jest/globals';
import {
  AvatarFinalObjectKeySchema,
  AvatarStagingObjectKeySchema,
  AvatarWorkClaimSchema,
  AvatarWorkFailureSchema,
  AvatarWorkTimestampSchema,
} from '../../../models/avatar-work.schema.js';
import { at, finalKey, stagingKey, uuid } from './fixtures.js';

describe('avatar work schemas', () => {
  it('accepts ISO times and Date objects', () => {
    expect(AvatarWorkTimestampSchema.safeParse(at(0)).success).toBe(true);
    expect(AvatarWorkTimestampSchema.safeParse(new Date()).success).toBe(true);
    expect(AvatarWorkTimestampSchema.safeParse('6 December 2026').success).toBe(
      false
    );
  });

  it('accepts staging and final keys with a version 4 UUID', () => {
    expect(AvatarStagingObjectKeySchema.safeParse(stagingKey).success).toBe(
      true
    );
    expect(AvatarFinalObjectKeySchema.safeParse(finalKey).success).toBe(true);
  });

  it('rejects keys in the wrong folder or with the wrong ending', () => {
    expect(
      AvatarStagingObjectKeySchema.safeParse(`avatars/final/${uuid}`).success
    ).toBe(false);
    expect(
      AvatarFinalObjectKeySchema.safeParse(`avatars/final/${uuid}.png`).success
    ).toBe(false);
    expect(
      AvatarFinalObjectKeySchema.safeParse(`avatars/final/../${uuid}.webp`)
        .success
    ).toBe(false);
  });

  it('accepts a claim whose lease ends after it starts', () => {
    expect(
      AvatarWorkClaimSchema.safeParse({
        token: 't',
        claimedAt: at(0),
        leaseExpiresAt: at(5),
      }).success
    ).toBe(true);
  });

  it('rejects a claim whose lease ends before or when it starts', () => {
    expect(
      AvatarWorkClaimSchema.safeParse({
        token: 't',
        claimedAt: at(5),
        leaseExpiresAt: at(5),
      }).success
    ).toBe(false);
    expect(
      AvatarWorkClaimSchema.safeParse({
        token: '',
        claimedAt: at(0),
        leaseExpiresAt: at(5),
      }).success
    ).toBe(false);
  });

  it('accepts only the known failure codes', () => {
    expect(
      AvatarWorkFailureSchema.safeParse({
        code: 'lease-expired',
        occurredAt: at(1),
      }).success
    ).toBe(true);
    expect(
      AvatarWorkFailureSchema.safeParse({ code: 'timeout', occurredAt: at(1) })
        .success
    ).toBe(false);
  });
});
