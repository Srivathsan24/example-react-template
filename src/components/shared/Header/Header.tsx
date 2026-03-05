import React from 'react'
import { useAppDispatch, useAppSelector } from '@store/index'
import { logout } from '@store/slices/authSlice'
import { toggleSidebar } from '@store/slices/uiSlice'

export const Header: React.FC = () => {
  const dispatch = useAppDispatch()
  const user = useAppSelector(state => state.auth.user)

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4 shadow-sm">
      <button onClick={() => dispatch(toggleSidebar())} className="text-gray-500 hover:text-gray-700">
        ☰
      </button>
      <div className="flex items-center gap-4">
        {user && (
          <>
            <span className="text-sm text-gray-600">
              {user.firstName} {user.lastName}
            </span>
            <button
              onClick={() => dispatch(logout())}
              className="rounded-md bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  )
}

export default Header
