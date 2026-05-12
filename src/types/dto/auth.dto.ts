/** Mirrors .NET LoginRequestDto */
export interface LoginRequestDto {
  username: string;
  password: string;
  email?: string;
  expiresInMins?: number;
}

/** Mirrors .NET LoginResponseDto */
export interface LoginResponseDto {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

/** Mirrors .NET RefreshTokenRequestDto */
export interface RefreshTokenRequestDto {
  refreshToken: string;
  expiresInMins?: number;
}

/** Mirrors .NET RefreshTokenResponseDto */
export interface RefreshTokenResponseDto {
  accessToken: string;
  refreshToken: string;
}

/** Mirrors .NET UserDto */
export interface UserDto {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  role: string;
}
