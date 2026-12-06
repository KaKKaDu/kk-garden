import { describe, expect, it } from '@jest/globals';
import {
  CreateGardenGiftPaymentRequestSchema,
  GardenGiftHistoryQuerySchema,
  GardenGiftHistoryResponseSchema,
} from '../garden-gift-payment.schema.js';

const item = {
  paymentId: 'pay-1',
  recipientEmail: 'friend@example.com',
  state: 'paid',
  invitationEmailStatus: 'sent',
  createdAt: '2026-12-06T10:00:00.000Z',
  paidAt: '2026-12-06T10:05:00.000Z',
};

describe('gift payment route schemas', () => {
  it('accepts a recipient email and normalises it', () => {
    expect(
      CreateGardenGiftPaymentRequestSchema.parse({
        recipientEmail: ' Friend@Example.com',
      })
    ).toEqual({
      recipientEmail: 'friend@example.com',
    });
  });

  it('rejects an invalid email and extra fields', () => {
    expect(
      CreateGardenGiftPaymentRequestSchema.safeParse({
        recipientEmail: 'friend',
      }).success
    ).toBe(false);
    expect(
      CreateGardenGiftPaymentRequestSchema.safeParse({
        recipientEmail: 'f@example.com',
        amount: 1,
      }).success
    ).toBe(false);
  });

  it('uses the default page for the gift history', () => {
    expect(GardenGiftHistoryQuerySchema.parse({})).toEqual({
      page: 1,
      pageSize: 50,
    });
  });

  it('accepts a history page', () => {
    expect(
      GardenGiftHistoryResponseSchema.safeParse({
        items: [item],
        page: 1,
        pageSize: 50,
        hasNextPage: false,
      }).success
    ).toBe(true);
  });

  it('rejects a history entry with an unknown state', () => {
    expect(
      GardenGiftHistoryResponseSchema.safeParse({
        items: [{ ...item, state: 'lost' }],
        page: 1,
        pageSize: 50,
        hasNextPage: false,
      }).success
    ).toBe(false);
  });
});
