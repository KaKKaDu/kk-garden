import { describe, expect, it } from '@jest/globals';
import {
  AvatarCleanupJobSchema,
  AvatarCleanupTargetSchema,
} from '../../../models/avatar-cleanup-job.schema.js';
import { at, finalKey, stagingKey } from './fixtures.js';

const pendingJob = {
  _id: 'job-1',
  ownerId: 'u1',
  target: { kind: 'displaced-avatar', objectKey: finalKey },
  createdAt: at(0),
  updatedAt: at(1),
  state: 'pending',
  attempts: 0,
  nextAttemptAt: at(2),
};

describe('avatar cleanup schemas', () => {
  it('accepts the three kinds of target', () => {
    expect(
      AvatarCleanupTargetSchema.safeParse({
        kind: 'staging',
        objectKey: stagingKey,
        uploadId: 'up1',
      }).success
    ).toBe(true);
    expect(
      AvatarCleanupTargetSchema.safeParse({
        kind: 'candidate',
        objectKey: finalKey,
        uploadId: 'up1',
      }).success
    ).toBe(true);
    expect(AvatarCleanupTargetSchema.safeParse(pendingJob.target).success).toBe(
      true
    );
  });

  it('rejects a staging target that points to a final picture', () => {
    expect(
      AvatarCleanupTargetSchema.safeParse({
        kind: 'staging',
        objectKey: finalKey,
        uploadId: 'up1',
      }).success
    ).toBe(false);
  });

  it('accepts a pending job', () => {
    expect(AvatarCleanupJobSchema.safeParse(pendingJob).success).toBe(true);
  });

  it('accepts a completed job with at least one attempt', () => {
    const { nextAttemptAt: _next, ...shape } = pendingJob;
    const job = {
      ...shape,
      state: 'completed',
      attempts: 1,
      completedAt: at(1),
    };

    expect(AvatarCleanupJobSchema.safeParse(job).success).toBe(true);
    expect(
      AvatarCleanupJobSchema.safeParse({ ...job, attempts: 0 }).success
    ).toBe(false);
  });

  it('rejects a job updated before it was created', () => {
    expect(
      AvatarCleanupJobSchema.safeParse({
        ...pendingJob,
        updatedAt: at(0),
        createdAt: at(1),
      }).success
    ).toBe(false);
  });

  it('rejects a finish time outside the job lifetime', () => {
    const { nextAttemptAt: _next, ...shape } = pendingJob;
    const job = {
      ...shape,
      state: 'completed',
      attempts: 1,
      completedAt: at(5),
    };

    expect(AvatarCleanupJobSchema.safeParse(job).success).toBe(false);
  });

  it('rejects fields that belong to another state', () => {
    expect(
      AvatarCleanupJobSchema.safeParse({ ...pendingJob, completedAt: at(1) })
        .success
    ).toBe(false);
  });
});
