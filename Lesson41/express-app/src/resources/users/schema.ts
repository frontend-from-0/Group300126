import z from 'zod';

export const createUserV1Request = z.object({
  username: z.string().trim().min(3, 'Username must be at least 3 chars').max(50, 'Username must be at most 50 chars'),
  email: z.email(),
});
