// Formatters
export const formatCurrency = (amount: number, currency = 'USD'): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)

export const formatDate = (date: string | Date, locale = 'en-US'): string =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(date))

export const formatNumber = (n: number): string =>
  new Intl.NumberFormat('en-US').format(n)

// String utils
export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()

export const truncate = (str: string, length: number): string =>
  str.length > length ? `${str.substring(0, length)}...` : str

// Object utils
export const omit = <T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> => {
  const result = { ...obj }
  keys.forEach(key => delete result[key])
  return result
}
