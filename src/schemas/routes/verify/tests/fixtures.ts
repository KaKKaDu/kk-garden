import type { OwnershipVerificationResult } from '../../../../types/index.js';

export const createVerificationResult = (): OwnershipVerificationResult => ({
  userExists: { status: 'success' },
  ownershipExists: { status: 'success' },
  signatureExists: { status: 'success' },
  visualisationExists: { status: 'success' },
  ownershipProofVerified: { status: 'success' },
  signatureProofVerified: { status: 'failed', error: 'Proof mismatch' },
  visualisationVerified: { status: 'blocked' },
});
