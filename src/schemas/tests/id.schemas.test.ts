import { describe, expect, it } from '@jest/globals';
import {
  AvatarCleanupJobIdSchema,
  GardenPaymentIdSchema,
  GardenShareGrantIdSchema,
  GardenShareRequestIdSchema,
  UserIdSchema,
  VisualisationIdSchema,
} from '../models/id.schemas.js';

describe('id schemas', () => {
  it('accept text ids', () => {
    expect(UserIdSchema.parse('user-1')).toBe('user-1');
    expect(VisualisationIdSchema.parse('65f0c0ffee')).toBe('65f0c0ffee');
  });

  it('reject ids that are not text', () => {
    expect(UserIdSchema.safeParse(1).success).toBe(false);
    expect(GardenPaymentIdSchema.safeParse(null).success).toBe(false);
  });

  it('reject empty ids', () => {
    expect(AvatarCleanupJobIdSchema.safeParse('').success).toBe(false);
    expect(GardenPaymentIdSchema.safeParse('').success).toBe(false);
    expect(GardenShareRequestIdSchema.safeParse('').success).toBe(false);
    expect(GardenShareGrantIdSchema.safeParse('').success).toBe(false);
    expect(UserIdSchema.safeParse('').success).toBe(false);
    expect(VisualisationIdSchema.safeParse('').success).toBe(false);
  });
});
