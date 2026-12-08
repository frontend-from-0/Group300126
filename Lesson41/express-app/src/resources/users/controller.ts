import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { createUserV1Schema, createUserV2Schema } from './schema';

// Hardcoded users for now
const users = [
  { username: 'john', email: 'john@example.com' },
  { username: 'jane', email: 'jane@example.com' },
];

// GET /v1/users
const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

// POST /v1/users - body: { username, email }
const createV1 = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = createUserV1Schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        error: 'Invalid input',
        details: z.flattenError(result.error).fieldErrors,
      });
      return;
    }

    const { username, email } = result.data;

    res.status(201).json({
      username,
      email,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};

// POST /v2/users - body: { name, surname, email }
const createV2 = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = createUserV2Schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        error: 'Invalid input',
        details: z.flattenError(result.error).fieldErrors,
      });
      return;
    }

    const { name, surname, email } = result.data;

    res.status(201).json({
      name,
      surname,
      email,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};

export default {
  getAll,
  createV1,
  createV2,
};
