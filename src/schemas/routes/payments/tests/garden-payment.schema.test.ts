import { describe, expect, it } from '@jest/globals';
import {
  CreateGardenPaymentRequestSchema,
  CurrentGardenPaymentResponseSchema,
  GardenPaymentIdParamsSchema,
  GardenPaymentResponseSchema,
} from '../garden-payment.schema.js';

const payment = {
  paymentId: 'pay-1',
  state: 'pending',
  isGift: false,
  invitationEmailStatus: 'not_required',
  createdAt: '2026-12-06T10:00:00.000Z',
  paidAt: null,
};

describe('payment route schemas', () => {
  it('accepts only an empty body to create a payment', () => {
    expect(CreateGardenPaymentRequestSchema.safeParse({}).success).toBe(true);
    expect(
      CreateGardenPaymentRequestSchema.safeParse({ amount: 10 }).success
    ).toBe(false);
  });

  it('rejects an empty payment id', () => {
    expect(
      GardenPaymentIdParamsSchema.safeParse({ paymentId: '' }).success
    ).toBe(false);
  });

  it('accepts a payment with the mock confirmation flag', () => {
    expect(
      GardenPaymentResponseSchema.safeParse({
        payment,
        mockConfirmationEnabled: true,
      }).success
    ).toBe(true);
  });

  it('accepts a payer email only when it is valid', () => {
    expect(
      GardenPaymentResponseSchema.safeParse({
        payment: { ...payment, payerEmail: 'payer@example.com' },
        mockConfirmationEnabled: false,
      }).success
    ).toBe(true);
    expect(
      GardenPaymentResponseSchema.safeParse({
        payment: { ...payment, payerEmail: 'payer' },
        mockConfirmationEnabled: false,
      }).success
    ).toBe(false);
  });

  it('accepts no current payment', () => {
    expect(
      CurrentGardenPaymentResponseSchema.safeParse({
        payment: null,
        mockConfirmationEnabled: false,
      }).success
    ).toBe(true);
    expect(
      GardenPaymentResponseSchema.safeParse({
        payment: null,
        mockConfirmationEnabled: false,
      }).success
    ).toBe(false);
  });
});
