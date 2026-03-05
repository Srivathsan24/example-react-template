import React from 'react'
import { useAppSelector } from '@store/index'

const statCards = [
  { label: 'Total Users', value: '1,240', change: '+12%' },
  { label: 'Active Sessions', value: '340', change: '+5%' },
  { label: 'Revenue', value: '$48,200', change: '+8%' },
  { label: 'Errors', value: '3', change: '-2%' },
]

export const DashboardOverview: React.FC = () => {
  const user = useAppSelector(state => state.auth.user)

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">
        Welcome back, {user?.firstName} 👋
      </h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map(card => (
          <div key={card.label} className="rounded-xl bg-white p-6 shadow-sm border">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className="mt-1 text-3xl font-bold text-gray-900">{card.value}</p>
            <p className="mt-1 text-sm text-green-600">{card.change} this month</p>
          </div>
        ))}
      </div>
    </div>
  )
}
