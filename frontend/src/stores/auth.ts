import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import * as authApi from '@/api/auth/auth'
import { router } from '@/router'
export interface AuthUser {
  id: string
  username: string
  email: string
  type: string | null
}

export const useAuthStore = defineStore('auth', () => {
  // access token живе тільки в пам'яті — після F5 його немає (відновлюємо через refresh)
  const accessToken = ref<string | null>(null)
  const user = ref<AuthUser | null>(null)

  const isAuthenticated = computed(() => !!accessToken.value)

  // одноразовий тихий рефреш на старті; кешуємо проміс, щоб guard міг його дочекатись
  let initPromise: Promise<void> | null = null
  function init(): Promise<void> {
    if (!initPromise) {
      initPromise = refresh()
        .then(() => {})
        .catch(() => {})
    }
    return initPromise
  }

  async function login(email: string, password: string) {
    const res = await authApi.login(email, password)
    if (res.success) {
      accessToken.value = res.accessToken
      user.value = res.user
    }
    return res
  }

  // повертає новий access token; кидає помилку, якщо refresh-cookie недійсна
  async function refresh(): Promise<string> {
    const res = await authApi.refresh()
    accessToken.value = res.accessToken
    user.value = res.user
    return res.accessToken
  }

  async function logout() {
    try {
      await authApi.logout()
    } catch {
      // ігноруємо помилку бекенда — все одно розлогінюємось локально
    } finally {
      clear() // спочатку чистимо стан, щоб guard пустив на /login
      router.push('/login')
    }
  }

  function clear() {
    accessToken.value = null
    user.value = null
  }

  return { accessToken, user, isAuthenticated, init, login, refresh, logout, clear }
})
