import { z } from 'zod';

// Validation for POST /v1/users
export const createUserV1Schema = z.object({
  username: z.string().trim().min(1, 'username is required'),
  email: z.email('email must be a valid email'),
});

// Validation for POST /v2/users
export const createUserV2Schema = z.object({
  name: z.string().trim().min(1, 'name is required'),
  surname: z.string().trim().min(1, 'surname is required'),
  email: z.email('email must be a valid email'),
});
