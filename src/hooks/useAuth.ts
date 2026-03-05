import { useAppDispatch, useAppSelector } from '@store/index'
import { setCredentials, logout } from '@store/slices/authSlice'
import { authApi } from '@services/api/authApi'
import { LoginCredentials } from '@typedefs/auth.types'

export const useAuth = () => {
  const dispatch = useAppDispatch()
  const { user, isAuthenticated, isLoading } = useAppSelector(state => state.auth)

  const login = async (credentials: LoginCredentials) => {
    const response = await authApi.login(credentials)
    dispatch(setCredentials({ user: response.data.user, token: response.data.token }))
  }

  const signOut = async () => {
    try {
      await authApi.logout()
    } finally {
      dispatch(logout())
    }
  }

  return { user, isAuthenticated, isLoading, login, signOut }
}
