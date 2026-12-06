import { describe, expect, it } from '@jest/globals';
import { AnimatedSpriteDtoSchema } from '../../schemas/models/animated-sprite-dto.schema.js';

const validDto = {
  key: 'simple-bush',
  fps: 2,
  animation: ['frame-1', 'frame-2'],
  framesReference: 'simple-bush-sprite-set',
};

describe('AnimatedSpriteDtoSchema', () => {
  it('accepts a full sprite', () => {
    expect(AnimatedSpriteDtoSchema.parse(validDto)).toEqual(validDto);
  });

  it('accepts an empty animation', () => {
    expect(
      AnimatedSpriteDtoSchema.safeParse({ ...validDto, animation: [] }).success
    ).toBe(true);
  });

  it('rejects a missing frames reference', () => {
    const { framesReference: _framesReference, ...dto } = validDto;

    expect(AnimatedSpriteDtoSchema.safeParse(dto).success).toBe(false);
  });

  it('rejects frames that are not text', () => {
    expect(
      AnimatedSpriteDtoSchema.safeParse({ ...validDto, animation: [1, 2] })
        .success
    ).toBe(false);
  });
});
