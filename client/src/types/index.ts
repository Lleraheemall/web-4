export type UserRole = 'ADMIN' | 'EDITOR' | 'VIEWER';
export type UserStatus = 'ACTIVE' | 'INACTIVE';
export type SortOrder = 'asc' | 'desc';

export interface Department {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  departmentId: number | null;
  department: Department | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserDto {
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  departmentId?: number | null;
}

export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: UserRole;
  status?: UserStatus;
  departmentId?: number | null;
}

export interface GetUsersQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: keyof Pick<User, 'firstName' | 'lastName' | 'email' | 'createdAt'>;
  sortOrder?: SortOrder;
  role?: UserRole;
  status?: UserStatus;
  departmentId?: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface NormalizedError {
  code: string;
  message: string;
  fieldErrors?: Record<string, string[]>;
  isNetworkError: boolean;
}
