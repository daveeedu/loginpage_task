import { http, HttpResponse } from 'msw';
import { env } from '@/config/env';

export const handlers = [
  http.post(`${env.API_BASE_URL}/auth/login`, () => {
    return HttpResponse.json({
      id: 1,
      username: 'emilys',
      email: 'emily.johnson@x.dummyjson.com',
      firstName: 'Emily',
      lastName: 'Johnson',
      gender: 'female',
      image: 'https://dummyjson.com/icon/emilys/128',
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    });
  }),

  http.post(`${env.API_BASE_URL}/auth/refresh`, () => {
    return HttpResponse.json({
      accessToken: 'mock-refreshed-token',
      refreshToken: 'mock-new-refresh-token',
    });
  }),
];
