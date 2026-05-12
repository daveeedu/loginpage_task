import { useCallback } from 'react';
import { useNavigate } from 'react-router';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginUser, logout, clearAuthError } from '../store/auth.slice';
import { ROUTES } from '@/config/routes';
import type { LoginRequestDto } from '@/types/dto/auth.dto';

export function useAuth() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading, error } = useAppSelector(
    (state) => state.auth,
  );

  const login = useCallback(
    async (credentials: LoginRequestDto & { rememberMe?: boolean }) => {
      const result = await dispatch(loginUser(credentials));
      if (loginUser.fulfilled.match(result)) {
        navigate(ROUTES.HOME);
      }
      return result;
    },
    [dispatch, navigate],
  );

  const signOut = useCallback(() => {
    dispatch(logout());
    navigate(ROUTES.AUTH.LOGIN);
  }, [dispatch, navigate]);

  const resetError = useCallback(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    signOut,
    resetError,
  };
}
