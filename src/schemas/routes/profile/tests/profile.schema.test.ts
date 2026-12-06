import { describe, expect, it } from '@jest/globals';
import {
  ProfileAccentHexSchema,
  ProfileBioSchema,
  ProfileDisplayNameSchema,
  ProfileLookupCodeSchema,
  ProfileSchema,
} from '../../../models/profile.schema.js';

describe('profile schemas', () => {
  it('trims the display name and accepts 1 to 40 characters', () => {
    expect(ProfileDisplayNameSchema.parse('  Kira  ')).toBe('Kira');
    expect(ProfileDisplayNameSchema.safeParse('a'.repeat(40)).success).toBe(
      true
    );
    expect(ProfileDisplayNameSchema.safeParse('a'.repeat(41)).success).toBe(
      false
    );
    expect(ProfileDisplayNameSchema.safeParse('   ').success).toBe(false);
  });

  it('counts an emoji as one character in the name', () => {
    expect(ProfileDisplayNameSchema.safeParse('🌱'.repeat(40)).success).toBe(
      true
    );
  });

  it('rejects names with line breaks or tabs', () => {
    expect(ProfileDisplayNameSchema.safeParse('Kira\nK').success).toBe(false);
    expect(ProfileDisplayNameSchema.safeParse('Kira\tK').success).toBe(false);
  });

  it('accepts a bio of 1 to 280 characters, with line breaks', () => {
    expect(ProfileBioSchema.safeParse('Line one\nLine two').success).toBe(true);
    expect(ProfileBioSchema.safeParse('b'.repeat(281)).success).toBe(false);
    expect(ProfileBioSchema.safeParse('').success).toBe(false);
  });

  it('accepts six-digit hex colours and writes them in lower case', () => {
    expect(ProfileAccentHexSchema.parse('#7DBE5E')).toBe('#7dbe5e');
    expect(ProfileAccentHexSchema.safeParse('7dbe5e').success).toBe(false);
    expect(ProfileAccentHexSchema.safeParse('#7dbe5').success).toBe(false);
  });

  it('turns a lookup code to capitals and rejects look-alike characters', () => {
    expect(ProfileLookupCodeSchema.parse(' abcdefghjkmnpqrs ')).toBe(
      'ABCDEFGHJKMNPQRS'
    );
    expect(ProfileLookupCodeSchema.safeParse('ABCDEFGHJKMNPQR0').success).toBe(
      false
    );
    expect(ProfileLookupCodeSchema.safeParse('ABCDEFGHJKMNPQRI').success).toBe(
      false
    );
    expect(ProfileLookupCodeSchema.safeParse('ABCDEFGHJKMNPQR').success).toBe(
      false
    );
  });

  it('accepts a stored profile and rejects unknown fields', () => {
    const profile = {
      _id: 'u1',
      displayName: 'Kira',
      lookupCode: 'ABCDEFGHJKMNPQRS',
    };

    expect(ProfileSchema.safeParse(profile).success).toBe(true);
    expect(
      ProfileSchema.safeParse({ ...profile, email: 'k@example.com' }).success
    ).toBe(false);
  });
});
