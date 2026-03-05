import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAppSelector } from '@store/index'
import { ROUTES } from './routes.config'

export const PrivateRoute: React.FC = () => {
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated)
  return isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.LOGIN} replace />
}

export default PrivateRoute
