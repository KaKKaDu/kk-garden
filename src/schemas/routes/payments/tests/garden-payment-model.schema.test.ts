import { describe, expect, it } from '@jest/globals';
import {
  GardenPaymentRecipientEmailSchema,
  GardenPaymentSchema,
} from '../../../models/garden-payment.schema.js';

const payment = {
  _id: 'pay-1',
  recipientEmail: 'friend@example.com',
  recipientUserId: null,
  isGift: true,
  paidByUserId: 'u1',
  state: 'pending',
  providerKind: 'mock',
  providerReference: null,
  createdAt: '2026-12-06T10:00:00.000Z',
  paidAt: null,
  ownershipId: null,
};

describe('GardenPaymentSchema', () => {
  it('trims the recipient email and writes it in lower case', () => {
    expect(
      GardenPaymentRecipientEmailSchema.parse('  Friend@Example.COM ')
    ).toBe('friend@example.com');
    expect(GardenPaymentRecipientEmailSchema.safeParse('friend').success).toBe(
      false
    );
  });

  it('sets "not sent" for a gift without an invitation status', () => {
    expect(GardenPaymentSchema.parse(payment).invitationEmailStatus).toBe(
      'not_sent'
    );
  });

  it('sets "not required" for a payment for oneself', () => {
    expect(
      GardenPaymentSchema.parse({ ...payment, isGift: false })
        .invitationEmailStatus
    ).toBe('not_required');
  });

  it('keeps a stored invitation status', () => {
    expect(
      GardenPaymentSchema.parse({ ...payment, invitationEmailStatus: 'sent' })
        .invitationEmailStatus
    ).toBe('sent');
  });

  it('accepts each payment state, including a deleted garden', () => {
    ['pending', 'paid', 'failed', 'refunded', 'garden_deleted'].forEach(
      (state: string) => {
        expect(
          GardenPaymentSchema.safeParse({ ...payment, state }).success
        ).toBe(true);
      }
    );
    expect(
      GardenPaymentSchema.safeParse({ ...payment, state: 'cancelled' }).success
    ).toBe(false);
  });

  it('rejects an empty provider and an empty provider reference', () => {
    expect(
      GardenPaymentSchema.safeParse({ ...payment, providerKind: '  ' }).success
    ).toBe(false);
    expect(
      GardenPaymentSchema.safeParse({ ...payment, providerReference: '' })
        .success
    ).toBe(false);
  });

  it('rejects unknown fields', () => {
    expect(
      GardenPaymentSchema.safeParse({ ...payment, amount: 10 }).success
    ).toBe(false);
  });
});
