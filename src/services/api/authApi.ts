import axiosInstance from '@lib/axios'
import { LoginCredentials, LoginResponse } from '@typedefs/auth.types'
import { ApiResponse } from '@typedefs/api.types'

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<ApiResponse<LoginResponse>> => {
    const response = await axiosInstance.post('/auth/login', credentials)
    return response.data
  },

  logout: async (): Promise<void> => {
    await axiosInstance.post('/auth/logout')
  },

  refreshToken: async (): Promise<ApiResponse<{ token: string }>> => {
    const response = await axiosInstance.post('/auth/refresh')
    return response.data
  },

  getMe: async (): Promise<ApiResponse<LoginResponse['user']>> => {
    const response = await axiosInstance.get('/auth/me')
    return response.data
  },
}
