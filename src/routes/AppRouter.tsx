import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { PrivateRoute } from './PrivateRoute'
import { ROUTES } from './routes.config'
import { MainLayout } from '@layouts/MainLayout'
import { AuthLayout } from '@layouts/AuthLayout'

const LoginPage = lazy(() => import('@pages/Login'))
const DashboardPage = lazy(() => import('@pages/Dashboard'))
const UsersPage = lazy(() => import('@pages/Users'))
const NotFoundPage = lazy(() => import('@pages/NotFound'))

const PageLoader = () => (
  <div className="flex h-full items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
  </div>
)

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public routes */}
          <Route
            path={ROUTES.LOGIN}
            element={
              <AuthLayout>
                <LoginPage />
              </AuthLayout>
            }
          />

          {/* Protected routes */}
          <Route element={<PrivateRoute />}>
            <Route element={<MainLayout>{null}</MainLayout>}>
              <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
              <Route path={ROUTES.USERS} element={<UsersPage />} />
            </Route>
          </Route>

          {/* Redirects */}
          <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.DASHBOARD} replace />} />
          <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default AppRouter
