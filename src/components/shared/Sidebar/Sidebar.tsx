import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAppSelector } from '@store/index'

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: '📊' },
  { label: 'Users', to: '/users', icon: '👥' },
  { label: 'Settings', to: '/settings', icon: '⚙️' },
]

export const Sidebar: React.FC = () => {
  const isOpen = useAppSelector(state => state.ui.sidebarOpen)

  return (
    <aside
      className={`flex h-full flex-col border-r bg-gray-900 text-white transition-all duration-300
        ${isOpen ? 'w-64' : 'w-16'}`}
    >
      <div className="flex items-center justify-center border-b border-gray-700 py-5">
        {isOpen ? (
          <span className="text-xl font-bold">EnterpriseApp</span>
        ) : (
          <span className="text-xl font-bold">EA</span>
        )}
      </div>
      <nav className="flex-1 py-4">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-gray-800
              ${isActive ? 'bg-gray-800 text-blue-400' : 'text-gray-300'}`
            }
          >
            <span>{item.icon}</span>
            {isOpen && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
