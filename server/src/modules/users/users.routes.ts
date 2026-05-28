import { Router } from 'express';
import { usersController } from './users.controller';
import {
  validate,
  CreateUserSchema,
  UpdateUserSchema,
  GetUserByIdSchema,
  GetUsersQuerySchema,
} from './users.schemas';

export const usersRouter = Router();

usersRouter.get('/', validate(GetUsersQuerySchema), usersController.getUsers);

usersRouter.get('/:id', validate(GetUserByIdSchema), usersController.getUserById);

usersRouter.post('/', validate(CreateUserSchema), usersController.createUser);

usersRouter.put('/:id', validate(UpdateUserSchema), usersController.updateUser);

usersRouter.delete('/:id', validate(GetUserByIdSchema), usersController.deleteUser);
