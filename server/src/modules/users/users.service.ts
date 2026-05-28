import { Prisma, User } from '../../../generated/prisma/client';
import { prisma } from '../../config/prisma';
import { AppError } from '../../middleware/errorHandler';
import { CreateUserInput, GetUsersQuery, UpdateUserInput } from './users.schemas';

export type UserWithDepartment = Prisma.UserGetPayload<{
  include: { department: true };
}>;

export interface PaginatedUsers {
  data: UserWithDepartment[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const usersService = {
  async getUsers(query: GetUsersQuery): Promise<PaginatedUsers> {
    const { page, limit, search, sortBy, sortOrder, role, status, departmentId } = query;

    const skip = (page - 1) * limit;

    const validSortFields = ['id', 'firstName', 'lastName', 'email', 'createdAt'] as const;
    const orderByField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const orderBy = { [orderByField]: sortOrder ?? 'desc' } as Prisma.UserOrderByWithRelationInput;

    const where: Prisma.UserWhereInput = {
      ...(role && { role }),
      ...(status && { status }),
      ...(departmentId && { departmentId }),
      ...(search && {
        OR: [
          { firstName: { contains: search, mode: 'insensitive' } },
          { lastName: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [total, users] = await Promise.all([
      prisma.user.count({ where }),
      prisma.user.findMany({
        where,
        include: { department: true },
        orderBy,
        skip,
        take: limit,
      }),
    ]);

    return {
      data: users,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  async getUserById(id: number): Promise<UserWithDepartment> {
    const user = await prisma.user.findUnique({
      where: { id },
      include: { department: true },
    });

    if (!user) {
      throw new AppError(404, 'NOT_FOUND', `User with id ${id} was not found.`);
    }

    return user;
  },

  async createUser(data: CreateUserInput): Promise<UserWithDepartment> {
    return prisma.user.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        role: data.role,
        status: data.status,
        departmentId: data.departmentId ?? null,
      },
      include: { department: true },
    });
  },

  async updateUser(id: number, data: UpdateUserInput): Promise<UserWithDepartment> {
    return prisma.user.update({
      where: { id },
      data: {
        ...data,
        departmentId: data.departmentId,
      },
      include: { department: true },
    });
  },

  async deleteUser(id: number): Promise<Pick<User, 'id'>> {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new AppError(404, 'NOT_FOUND', `User with id ${id} was not found.`);
    }

    await prisma.user.delete({ where: { id } });
    return { id };
  },
};
