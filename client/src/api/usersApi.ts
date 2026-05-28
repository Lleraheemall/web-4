import httpClient from './httpClient';
import { normalizeError } from './errorAdapter';
import type {
  User,
  CreateUserDto,
  UpdateUserDto,
  GetUsersQueryParams,
  PaginatedResponse,
  ApiSuccessResponse,
} from '@/types';

function buildQueryString(params: GetUsersQueryParams): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value));
    }
  });

  return searchParams.toString();
}

export const usersApi = {
  async getUsers(
    params: GetUsersQueryParams = {}
  ): Promise<PaginatedResponse<User>> {
    try {
      const qs = buildQueryString(params);
      const response = await httpClient.get<
        ApiSuccessResponse<User[]> & { meta: PaginatedResponse<User>['meta'] }
      >(`/users${qs ? `?${qs}` : ''}`);

      return {
        data: response.data.data,
        meta: response.data.meta,
      };
    } catch (err) {
      throw normalizeError(err);
    }
  },

  async getUserById(id: number): Promise<User> {
    try {
      const response = await httpClient.get<ApiSuccessResponse<User>>(`/users/${id}`);
      return response.data.data;
    } catch (err) {
      throw normalizeError(err);
    }
  },

  async createUser(dto: CreateUserDto): Promise<User> {
    try {
      const response = await httpClient.post<ApiSuccessResponse<User>>('/users', dto);
      return response.data.data;
    } catch (err) {
      throw normalizeError(err);
    }
  },

  async updateUser(id: number, dto: UpdateUserDto): Promise<User> {
    try {
      const response = await httpClient.put<ApiSuccessResponse<User>>(`/users/${id}`, dto);
      return response.data.data;
    } catch (err) {
      throw normalizeError(err);
    }
  },

  async deleteUser(id: number): Promise<{ id: number }> {
    try {
      const response = await httpClient.delete<ApiSuccessResponse<{ id: number }>>(
        `/users/${id}`
      );
      return response.data.data;
    } catch (err) {
      throw normalizeError(err);
    }
  },
};
