export const APP_NAME = import.meta.env.VITE_APP_NAME || 'EnterpriseApp'
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 10,
  LIMIT_OPTIONS: [10, 25, 50, 100],
}

export const LOCAL_STORAGE_KEYS = {
  TOKEN: 'token',
  THEME: 'theme',
  LANGUAGE: 'language',
}

export const QUERY_KEYS = {
  USERS: 'users',
  AUTH_ME: 'auth-me',
  DASHBOARD: 'dashboard',
} as const
