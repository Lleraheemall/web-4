import { Request, Response, NextFunction } from 'express';
import { usersService } from './users.service';
import { GetUsersQuery } from './users.schemas';

export const usersController = {
  async getUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const query = (req as any).validatedQuery ?? (req.query as unknown as GetUsersQuery);
      const result = await usersService.getUsers(query);
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  },

  async getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      const user = await usersService.getUserById(id);
      res.status(200).json({ success: true, data: user });
    } catch (err) {
      next(err);
    }
  },

  async createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = await usersService.createUser(req.body);
      res.status(201).json({ success: true, data: user });
    } catch (err) {
      next(err);
    }
  },

  async updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      const user = await usersService.updateUser(id, req.body);
      res.status(200).json({ success: true, data: user });
    } catch (err) {
      next(err);
    }
  },

  async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      const result = await usersService.deleteUser(id);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  },
};
