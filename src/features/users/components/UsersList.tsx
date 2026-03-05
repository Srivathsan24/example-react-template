import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { userApi } from '@services/api/userApi'
import { usePagination } from '@hooks/usePagination'

export const UsersList: React.FC = () => {
  const { page, limit, nextPage, prevPage } = usePagination()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['users', page, limit],
    queryFn: () => userApi.getUsers(page, limit),
  })

  if (isLoading) return <p className="text-gray-500">Loading users...</p>
  if (isError) return <p className="text-red-500">Failed to load users.</p>

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Users</h2>
      <table className="w-full rounded-xl bg-white shadow-sm border overflow-hidden">
        <thead className="bg-gray-50 text-sm text-gray-500">
          <tr>
            <th className="px-6 py-3 text-left">Name</th>
            <th className="px-6 py-3 text-left">Email</th>
            <th className="px-6 py-3 text-left">Role</th>
          </tr>
        </thead>
        <tbody className="divide-y text-sm">
          {data?.data.map(user => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-6 py-4">{user.firstName} {user.lastName}</td>
              <td className="px-6 py-4">{user.email}</td>
              <td className="px-6 py-4 capitalize">{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
        <span>Page {page} of {data?.totalPages ?? '—'}</span>
        <div className="flex gap-2">
          <button onClick={prevPage} disabled={page === 1} className="rounded px-3 py-1 border hover:bg-gray-100 disabled:opacity-40">Prev</button>
          <button onClick={nextPage} disabled={page === data?.totalPages} className="rounded px-3 py-1 border hover:bg-gray-100 disabled:opacity-40">Next</button>
        </div>
      </div>
    </div>
  )
}
