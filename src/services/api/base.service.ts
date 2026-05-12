import { get, post, put, del } from '@/lib/api-client';
import type { PaginatedResponse, PaginationParams } from '@/types/api.types';

export function createCrudService<T, CreateDto = Partial<T>, UpdateDto = Partial<T>>(
  basePath: string,
) {
  return {
    getAll: (params?: PaginationParams) =>
      get<PaginatedResponse<T>>(basePath, { params }),

    getById: (id: number | string) => get<T>(`${basePath}/${id}`),

    create: (data: CreateDto) => post<T, CreateDto>(basePath, data),

    update: (id: number | string, data: UpdateDto) =>
      put<T, UpdateDto>(`${basePath}/${id}`, data),

    remove: (id: number | string) => del<void>(`${basePath}/${id}`),
  };
}
