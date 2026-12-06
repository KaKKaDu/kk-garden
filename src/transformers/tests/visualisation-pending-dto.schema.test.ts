import { describe, expect, it } from '@jest/globals';
import { VisualisationPendingDtoSchema } from '../../schemas/models/visualisation-pending-dto.schema.js';
import { gardenDrawDataTransformer } from '../garden-draw-data.transformer.js';
import { createGardenDrawData } from './fixtures.js';

const createDto = () => ({
  _id: '65f000000000000000000001',
  pendingId: 'pending-1',
  ownerId: 'user-1',
  data: gardenDrawDataTransformer.toDto(createGardenDrawData()),
  createdAt: '2026-12-06T10:00:00.000Z',
});

describe('VisualisationPendingDtoSchema', () => {
  it('accepts a pending garden with its owner', () => {
    expect(VisualisationPendingDtoSchema.safeParse(createDto()).success).toBe(
      true
    );
  });

  it('rejects an empty owner id', () => {
    expect(
      VisualisationPendingDtoSchema.safeParse({ ...createDto(), ownerId: '' })
        .success
    ).toBe(false);
  });

  it('rejects a missing pending id', () => {
    const { pendingId: _pendingId, ...dto } = createDto();

    expect(VisualisationPendingDtoSchema.safeParse(dto).success).toBe(false);
  });
});
