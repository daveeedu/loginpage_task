import { post, get } from '@/lib/api-client';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import type { LoginRequestDto, LoginResponseDto } from '@/types/dto/auth.dto';
import type { AuthUser } from '@/types/auth.types';

export const authApi = {
  login: (credentials: LoginRequestDto) =>
    post<LoginResponseDto, LoginRequestDto>(API_ENDPOINTS.AUTH.LOGIN, credentials),

  getMe: () => get<AuthUser>(API_ENDPOINTS.AUTH.ME),

  logout: () => post<void>(API_ENDPOINTS.AUTH.LOGOUT),
};
