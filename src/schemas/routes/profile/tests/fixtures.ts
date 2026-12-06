export const uuid = '3f2b8c1e-9a4d-4c7b-8e21-5d6f7a8b9c0d';
export const stagingKey = `avatars/staging/${uuid}`;
export const finalKey = `avatars/final/${uuid}.webp`;

export const at = (minutes: number): string =>
  new Date(Date.UTC(2026, 11, 6, 10, minutes)).toISOString();

export const avatarDelivery = {
  url: 'https://storage.example.com/avatar.webp',
  expiresAt: at(30),
};
