export type Nullable<T> = T | null
export type Optional<T> = T | undefined

export interface SelectOption {
  label: string
  value: string | number
}

export interface TableColumn<T> {
  key: keyof T
  label: string
  sortable?: boolean
  render?: (value: T[keyof T], row: T) => React.ReactNode
}

export type Status = 'idle' | 'loading' | 'success' | 'error'

export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}
