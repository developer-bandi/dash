import { trpcBasicClient } from './trpc'
import { setAccessToken } from './accessToken'
import { refreshAccessToken } from './refreshAccessToken'

export interface AuthUser {
  id: string
  nickname: string
  email: string
}

export interface AuthSession {
  user: AuthUser | null
}

export const AUTH_SESSION_QUERY_KEY = ['auth', 'session'] as const

export const fetchAuthSession = async (): Promise<AuthSession> => {
  const token = await refreshAccessToken()

  if (!token) {
    return { user: null }
  }

  try {
    const user = await trpcBasicClient.auth.me.query()
    return { user }
  } catch {
    setAccessToken(null)
    return { user: null }
  }
}
