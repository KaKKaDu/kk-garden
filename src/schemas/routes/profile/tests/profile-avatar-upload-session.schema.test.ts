import { describe, expect, it } from '@jest/globals';
import {
  ProfileAvatarUploadResultSchema,
  ProfileAvatarUploadSessionSchema,
} from '../../../models/profile-avatar-upload-session.schema.js';
import { at, finalKey, stagingKey } from './fixtures.js';

const base = {
  _id: 'up1',
  ownerId: 'u1',
  stagingObjectKey: stagingKey,
  contentType: 'image/png',
  byteSize: 120_000,
  createdAt: at(0),
  updatedAt: at(2),
  expiresAt: at(15),
};

describe('avatar upload session schemas', () => {
  it('accepts a pending session', () => {
    expect(
      ProfileAvatarUploadSessionSchema.safeParse({
        ...base,
        state: 'pending',
        attempts: 0,
        retryAt: at(1),
      }).success
    ).toBe(true);
  });

  it('accepts a completed session with a picture of up to 512 pixels', () => {
    const result = {
      objectKey: finalKey,
      width: 512,
      height: 256,
      committedAt: at(2),
    };

    expect(
      ProfileAvatarUploadSessionSchema.safeParse({
        ...base,
        state: 'completed',
        attempts: 1,
        result,
      }).success
    ).toBe(true);
    expect(
      ProfileAvatarUploadResultSchema.safeParse({ ...result, width: 513 })
        .success
    ).toBe(false);
  });

  it('accepts a rejected session with a known reason', () => {
    const session = {
      ...base,
      state: 'rejected',
      attempts: 1,
      reason: 'invalid-image',
      finishedAt: at(2),
    };

    expect(ProfileAvatarUploadSessionSchema.safeParse(session).success).toBe(
      true
    );
    expect(
      ProfileAvatarUploadSessionSchema.safeParse({
        ...session,
        reason: 'too-big',
      }).success
    ).toBe(false);
  });

  it('rejects a session that expires when it is created', () => {
    expect(
      ProfileAvatarUploadSessionSchema.safeParse({
        ...base,
        expiresAt: at(0),
        state: 'pending',
        attempts: 0,
        retryAt: at(1),
      }).success
    ).toBe(false);
  });

  it('rejects an expired session that finished before its expiry', () => {
    expect(
      ProfileAvatarUploadSessionSchema.safeParse({
        ...base,
        updatedAt: at(20),
        state: 'expired',
        attempts: 0,
        finishedAt: at(10),
      }).success
    ).toBe(false);
  });

  it('rejects a file type that is not allowed', () => {
    expect(
      ProfileAvatarUploadSessionSchema.safeParse({
        ...base,
        contentType: 'image/gif',
        state: 'pending',
        attempts: 0,
        retryAt: at(1),
      }).success
    ).toBe(false);
  });
});
