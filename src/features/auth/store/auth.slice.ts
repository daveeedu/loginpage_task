import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '@/config/constants';
import { UserRole } from '@/config/constants';
import { authApi } from '../api/auth.api';
import type { AuthState, AuthUser } from '@/types/auth.types';
import type { LoginRequestDto } from '@/types/dto/auth.dto';

function loadPersistedUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

const persistedUser = loadPersistedUser();

const initialState: AuthState = {
  user: persistedUser,
  tokens: null,
  isAuthenticated: persistedUser !== null,
  isLoading: false,
  error: null,
};

export const loginUser = createAsyncThunk<
  AuthUser,
  LoginRequestDto & { rememberMe?: boolean },
  { rejectValue: string }
>('auth/loginUser', async ({ rememberMe, ...credentials }, { rejectWithValue }) => {
  try {
    const data = await authApi.login(credentials);

    const user: AuthUser = {
      id: data.id,
      username: data.username,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      gender: data.gender,
      image: data.image,
      role: UserRole.USER,
    };

    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, data.accessToken);
    if (data.refreshToken) {
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, data.refreshToken);
    }

    if (rememberMe) {
      localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
    }

    return user;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Login failed';
    return rejectWithValue(message);
  }
});

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.tokens = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    },
    clearAuthError(state) {
      state.error = null;
    },
    setUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(action.payload));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Login failed';
      });
  },
});

export const { logout, clearAuthError, setUser } = authSlice.actions;
