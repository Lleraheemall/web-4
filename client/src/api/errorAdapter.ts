import { AxiosError } from 'axios';
import type { ApiErrorResponse, NormalizedError } from '@/types';

export function normalizeError(error: unknown): NormalizedError {
  if (error instanceof AxiosError && error.response) {
    const responseData = error.response.data as ApiErrorResponse;

    if (responseData?.error) {
      return {
        code: responseData.error.code,
        message: responseData.error.message,
        fieldErrors: responseData.error.details,
        isNetworkError: false,
      };
    }

    return {
      code: `HTTP_${error.response.status}`,
      message: error.message || 'An error occurred.',
      isNetworkError: false,
    };
  }

  if (error instanceof AxiosError && !error.response) {
    return {
      code: 'NETWORK_ERROR',
      message: 'Unable to reach the server. Check your connection.',
      isNetworkError: true,
    };
  }

  if (error instanceof Error) {
    return {
      code: 'CLIENT_ERROR',
      message: error.message,
      isNetworkError: false,
    };
  }

  return {
    code: 'UNKNOWN_ERROR',
    message: 'An unknown error occurred.',
    isNetworkError: false,
  };
}
