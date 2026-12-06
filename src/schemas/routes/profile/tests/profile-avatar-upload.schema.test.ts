import { describe, expect, it } from '@jest/globals';
import {
  ProfileAvatarUploadRequestSchema,
  ProfileAvatarUploadResponseSchema,
} from '../profile-avatar-upload.schema.js';
import { at } from './fixtures.js';

describe('avatar upload route schemas', () => {
  it('accepts JPEG, PNG and WebP pictures', () => {
    ['image/jpeg', 'image/png', 'image/webp'].forEach((contentType: string) => {
      expect(
        ProfileAvatarUploadRequestSchema.safeParse({
          contentType,
          byteSize: 1000,
        }).success
      ).toBe(true);
    });
  });

  it('rejects other file types', () => {
    expect(
      ProfileAvatarUploadRequestSchema.safeParse({
        contentType: 'image/svg+xml',
        byteSize: 1000,
      }).success
    ).toBe(false);
  });

  it('accepts sizes from 1 byte to 5 MB', () => {
    expect(
      ProfileAvatarUploadRequestSchema.safeParse({
        contentType: 'image/png',
        byteSize: 5_000_000,
      }).success
    ).toBe(true);
    expect(
      ProfileAvatarUploadRequestSchema.safeParse({
        contentType: 'image/png',
        byteSize: 5_000_001,
      }).success
    ).toBe(false);
    expect(
      ProfileAvatarUploadRequestSchema.safeParse({
        contentType: 'image/png',
        byteSize: 0,
      }).success
    ).toBe(false);
  });

  it('accepts an upload answer with an id, a URL and an expiry', () => {
    expect(
      ProfileAvatarUploadResponseSchema.safeParse({
        uploadId: 'up1',
        uploadUrl: 'https://storage.example.com/upload',
        expiresAt: at(15),
      }).success
    ).toBe(true);
  });
});
