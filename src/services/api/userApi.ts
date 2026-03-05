import axiosInstance from '@lib/axios'
import { User } from '@typedefs/auth.types'
import { ApiResponse, PaginatedResponse } from '@typedefs/api.types'

export const userApi = {
  getUsers: async (page = 1, limit = 10): Promise<PaginatedResponse<User>> => {
    const response = await axiosInstance.get('/users', { params: { page, limit } })
    return response.data
  },

  getUserById: async (id: string): Promise<ApiResponse<User>> => {
    const response = await axiosInstance.get(`/users/${id}`)
    return response.data
  },

  updateUser: async (id: string, data: Partial<User>): Promise<ApiResponse<User>> => {
    const response = await axiosInstance.patch(`/users/${id}`, data)
    return response.data
  },

  deleteUser: async (id: string): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.delete(`/users/${id}`)
    return response.data
  },
}
