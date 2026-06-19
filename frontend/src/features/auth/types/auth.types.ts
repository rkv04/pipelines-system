import { z } from 'zod';

import { loginSchema, registerSchema } from './auth.schemas.js';


export type LoginDto = z.infer<typeof loginSchema>;
export type RegisterDto = z.infer<typeof registerSchema>;


export interface User {
  id: string;
  email: string;
  name: string;
};

export interface AuthResponse {
  accessToken: string;
  user: User;
};

export interface RefreshResponse {
  accessToken: string;
};