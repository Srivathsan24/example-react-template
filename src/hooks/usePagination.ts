import { useState } from 'react'

interface UsePaginationProps {
  initialPage?: number
  initialLimit?: number
}

export const usePagination = ({ initialPage = 1, initialLimit = 10 }: UsePaginationProps = {}) => {
  const [page, setPage] = useState(initialPage)
  const [limit, setLimit] = useState(initialLimit)

  const nextPage = () => setPage(p => p + 1)
  const prevPage = () => setPage(p => Math.max(1, p - 1))
  const goToPage = (p: number) => setPage(p)
  const changeLimit = (l: number) => { setLimit(l); setPage(1) }

  return { page, limit, nextPage, prevPage, goToPage, changeLimit }
}
