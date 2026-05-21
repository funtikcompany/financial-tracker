import type { AxiosError, InternalAxiosRequestConfig } from 'axios'
import type { Router } from 'vue-router'
import instance from '@/axios/index'
import { useAuthStore } from '@/stores/auth'

type RetriableConfig = InternalAxiosRequestConfig & { _retried?: boolean }

// спільний проміс рефрешу: якщо кілька запитів впали з 401 одночасно,
// рефреш виконується ОДИН раз, решта чекають його результат (single-flight)
let refreshPromise: Promise<string> | null = null

export function setupInterceptors(router: Router) {
  // до кожного запиту чіпляємо актуальний access token
  instance.interceptors.request.use((config) => {
    const auth = useAuthStore()
    if (auth.accessToken) {
      config.headers.Authorization = `Bearer ${auth.accessToken}`
    }
    return config
  })

  instance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const original = error.config as RetriableConfig | undefined
      const status = error.response?.status
      const isRefreshCall = original?.url?.includes('/auth/refresh')

      // не чіпаємо: не 401, немає config, вже пробували, або це сам refresh
      if (status !== 401 || !original || original._retried || isRefreshCall) {
        return Promise.reject(error)
      }

      original._retried = true
      const auth = useAuthStore()
      try {
        refreshPromise = refreshPromise ?? auth.refresh()
        const newToken = await refreshPromise
        refreshPromise = null

        original.headers.Authorization = `Bearer ${newToken}`
        return instance(original) // тихо повторюємо оригінальний запит
      } catch (refreshError) {
        refreshPromise = null
        auth.clear()
        router.push({ name: 'login' }) // refresh теж недійсний → на логін
        return Promise.reject(refreshError)
      }
    },
  )
}
