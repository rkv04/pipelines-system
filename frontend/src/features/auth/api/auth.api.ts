import { publicApi, privateApi } from "../../../shared/api/apiClient";
import type { LoginDto, AuthResponse, RegisterDto } from "../types/auth.types";


export const authApi = {
  login: async (dto: LoginDto): Promise<AuthResponse> => {
    const { data } = await publicApi.post<AuthResponse>('/auth/login', dto);
    return data;
  },

  register: async (dto: RegisterDto): Promise<AuthResponse> => {
    const { data } = await publicApi.post<AuthResponse>('/auth/register', dto);
    return data;
  },

  logout: async (): Promise<void> => {
    await privateApi.post('/auth/logout');
  },
};