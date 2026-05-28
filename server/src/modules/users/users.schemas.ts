import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

const UserRoleEnum = z.enum(['ADMIN', 'EDITOR', 'VIEWER']);
const UserStatusEnum = z.enum(['ACTIVE', 'INACTIVE']);
const SortOrderEnum = z.enum(['asc', 'desc']);
const SortableFields = z.enum(['id', 'firstName', 'lastName', 'email', 'createdAt']);

export const CreateUserSchema = z.object({
  body: z.object({
    firstName: z.string().min(1, 'First name is required').max(100),
    lastName: z.string().min(1, 'Last name is required').max(100),
    email: z.string().email('Must be a valid email address'),
    role: UserRoleEnum,
    status: UserStatusEnum,
    departmentId: z.number().int().positive().or(z.null()).optional(),
  }),
});

export const UpdateUserSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, 'ID must be a positive integer'),
  }),
  body: z.object({
    firstName: z.string().min(1).max(100).optional(),
    lastName: z.string().min(1).max(100).optional(),
    email: z.string().email().optional(),
    role: UserRoleEnum.optional(),
    status: UserStatusEnum.optional(),
    departmentId: z.number().int().positive().or(z.null()).optional(),
  }),
});

export const GetUserByIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, 'ID must be a positive integer'),
  }),
});

export const GetUsersQuerySchema = z.object({
  query: z.object({
    page: z.string().regex(/^\d+$/).default('1').transform(Number),
    limit: z.string().regex(/^\d+$/).default('10').transform(Number),
    search: z.string().optional(),
    sortBy: SortableFields.default('createdAt'),
    sortOrder: SortOrderEnum.default('desc'),
    role: UserRoleEnum.optional(),
    status: UserStatusEnum.optional(),
    departmentId: z.string().regex(/^\d+$/).transform(Number).optional(),
  }),
});

export type CreateUserInput = z.infer<typeof CreateUserSchema>['body'];
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>['body'];
export type GetUsersQuery = z.infer<typeof GetUsersQuerySchema>['query'];

export function validate(schema: z.ZodType) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      next(result.error);
      return;
    }

    const data = result.data as {
      body?: unknown;
      params?: unknown;
      query?: unknown;
    };

    if (data.body !== undefined) req.body = data.body;
    if (data.params !== undefined) req.params = data.params as typeof req.params;

    if (data.query !== undefined) {
      (req as any).validatedQuery = data.query;
    }

    next();
  };
}
