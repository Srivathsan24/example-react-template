import React from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@routes/routes.config'

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center">
      <h1 className="text-8xl font-extrabold text-blue-600">404</h1>
      <p className="mt-4 text-2xl font-semibold text-gray-800">Page Not Found</p>
      <p className="mt-2 text-gray-500">The page you are looking for does not exist.</p>
      <Link
        to={ROUTES.DASHBOARD}
        className="mt-6 rounded-md bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700"
      >
        Back to Dashboard
      </Link>
    </div>
  )
}

export default NotFoundPage
