import { Request, Response, NextFunction } from 'express';
import { createUserV1Request } from '../schema';
import { v4 as uuidv4 } from 'uuid';
import z from 'zod';
import { toUserApi, User } from './types';
import logger from '../../../common/logger';

const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // use dummy data for now
    const users = ['John Doe', 'Jane Doe', 'John Smith', 'Jane Smith'];
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log('Req', req.body);
    const validationResult = createUserV1Request.safeParse(req.body);

    if (!validationResult.success) {
      logger.info(`Received incorrect request data when creteating a new user.`);
      res.status(400).json({
        error: 'Invalid input',
        details: z.flattenError(validationResult.error).fieldErrors,
      });
      return;
    }

    const now = new Date().toISOString();

    const newUser: User = {
      username: validationResult.data.username,
      email: validationResult.data.email,
      id: uuidv4(),
      createdAt: now,
      updatedAt: now,
    };

    const responseData = toUserApi(newUser);

    res.status(201).json(responseData);
  } catch (error) {
    next(error);
  }
};

export default {
  getAll,
  createUser,
};
