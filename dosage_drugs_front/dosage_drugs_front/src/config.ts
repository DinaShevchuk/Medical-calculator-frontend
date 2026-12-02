// Режим GitHub Pages: VITE_USE_MOCK=true. Локальный запуск с backend: false.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
export const APP_BASE_URL = import.meta.env.BASE_URL

export const publicAsset = (path: string) =>
  `${APP_BASE_URL}${path.replace(/^\//, '')}`
