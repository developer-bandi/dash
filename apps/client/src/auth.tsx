import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query'
import { trpcBasicClient } from './utils/trpc'
import { setAccessToken } from './utils/accessToken'
import { refreshAccessToken } from './utils/refreshAccessToken'
import {
  AUTH_SESSION_QUERY_KEY,
  fetchAuthSession,
  type AuthUser,
} from './utils/authSession'
import { isTRPCClientError } from '@trpc/client'
import { toast } from 'sonner'
import router from './router'

interface AuthState {
  isAuth: boolean
  user: AuthUser | null
  login: (email: string, password: string) => Promise<boolean>
  register: (
    email: string,
    nickname: string,
    password: string,
  ) => Promise<boolean>
  resetPassword: (email: string, password: string) => Promise<boolean>
  logout: () => Promise<void>
  refreshAccessToken: () => Promise<string | null>
}

const AuthContext = createContext<AuthState | undefined>(undefined)

const REFRESH_INTERVAL_MS = 5 * 60 * 1000

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const { data: session } = useSuspenseQuery({
    queryKey: AUTH_SESSION_QUERY_KEY,
    queryFn: fetchAuthSession,
    staleTime: Infinity,
  })
  const user = session.user

  const updateUser = (nextUser: AuthUser | null) => {
    queryClient.setQueryData(AUTH_SESSION_QUERY_KEY, { user: nextUser })
  }

  useEffect(
    function refreshAccessTokenEffect() {
      if (!user) {
        return
      }

      const intervalId = setInterval(() => {
        void refreshAccessToken()
      }, REFRESH_INTERVAL_MS)

      return () => clearInterval(intervalId)
    },
    [user],
  )

  const login = async (email: string, password: string) => {
    try {
      const response = await trpcBasicClient.auth.login.mutate({
        email,
        password,
      })

      setAccessToken(response.accessToken)
      updateUser(response.user)

      return true
    } catch (error) {
      if (!isTRPCClientError(error)) {
        throw error
      }

      if (!error.data) {
        toast.error('네트워크 연결을 확인해 주세요.')
        return false
      }

      const data = error.data as {
        requestId?: string
        appCode?: string
        httpStatus?: number
      }
      const { requestId, appCode } = data

      if (data.httpStatus === 401) {
        if (appCode === 'INVALID_CREDENTIALS') {
          toast.error('이메일 또는 비밀번호가 일치하지 않습니다.')
          return false
        }
      }

      if (
        data.httpStatus === 408 ||
        data.httpStatus === 429 ||
        data.httpStatus === 502 ||
        data.httpStatus === 503 ||
        data.httpStatus === 504
      ) {
        toast.error(
          `서버 에러가 발생하였습니다. 잠시 후 다시 시도해 주세요.\n(문의 코드: ${requestId})`,
        )
        return false
      }

      toast.error(
        `오류가 발생했습니다. 문제가 지속되면 고객센터로 문의해 주세요.\n(문의 코드: ${requestId})`,
      )

      return false
    }
  }

  const register = async (
    email: string,
    nickname: string,
    password: string,
  ) => {
    try {
      const response = await trpcBasicClient.auth.register.mutate({
        email,
        nickname,
        password,
      })

      setAccessToken(response.accessToken)
      updateUser(response.user)

      return true
    } catch (error) {
      if (!isTRPCClientError(error)) {
        throw error
      }

      if (!error.data) {
        toast.error('네트워크 연결을 확인해 주세요.')
        return false
      }

      const data = error.data as {
        requestId?: string
        appCode?: string
        httpStatus?: number
      }
      const { requestId, appCode } = data

      if (data.httpStatus === 400) {
        if (appCode === 'VERIFICATION_NOT_FOUND') {
          toast.error('이메일 인증이 완료되지 않았습니다.')
          return false
        }
      }

      if (data.httpStatus === 409) {
        toast.error(error.message)
        return false
      }

      if (
        data.httpStatus === 408 ||
        data.httpStatus === 429 ||
        data.httpStatus === 502 ||
        data.httpStatus === 503 ||
        data.httpStatus === 504
      ) {
        toast.error(
          `서버 에러가 발생하였습니다. 잠시 후 다시 시도해 주세요.\n(문의 코드: ${requestId})`,
        )
        return false
      }

      toast.error(
        `오류가 발생했습니다. 문제가 지속되면 고객센터로 문의해 주세요.\n(문의 코드: ${requestId})`,
      )

      return false
    }
  }

  const resetPassword = async (email: string, password: string) => {
    try {
      const response = await trpcBasicClient.auth.resetPassword.mutate({
        email,
        password,
      })

      toast.success(`${response.message} 새 비밀번호로 로그인해 주세요.`)

      return true
    } catch (error) {
      if (!isTRPCClientError(error)) {
        throw error
      }

      if (!error.data) {
        toast.error('네트워크 연결을 확인해 주세요.')
        return false
      }

      const data = error.data as {
        requestId?: string
        appCode?: string
        httpStatus?: number
      }
      const { requestId, appCode } = data

      if (data.httpStatus === 400) {
        if (appCode === 'VERIFICATION_NOT_FOUND') {
          toast.error(
            '이메일 인증이 완료되지 않았습니다. 인증을 다시 진행해 주세요.',
          )
          return false
        }
      }

      if (data.httpStatus === 404) {
        if (appCode === 'USER_NOT_FOUND') {
          toast.error('가입된 이메일이 아닙니다.')
          return false
        }
      }

      if (
        data.httpStatus === 408 ||
        data.httpStatus === 429 ||
        data.httpStatus === 502 ||
        data.httpStatus === 503 ||
        data.httpStatus === 504
      ) {
        toast.error(
          `서버 에러가 발생하였습니다. 잠시 후 다시 시도해 주세요.\n(문의 코드: ${requestId})`,
        )
        return false
      }

      toast.error(
        `오류가 발생했습니다. 문제가 지속되면 고객센터로 문의해 주세요.\n(문의 코드: ${requestId})`,
      )

      return false
    }
  }

  const logout = async () => {
    try {
      await trpcBasicClient.auth.logout.mutate()
      setAccessToken(null)
      updateUser(null)
      void router.navigate({ to: '/login' })
    } catch (error) {
      if (!isTRPCClientError(error)) {
        throw error
      }

      const httpStatus = (error.data as { httpStatus?: number } | undefined)
        ?.httpStatus

      if (httpStatus === 400) {
        toast.error(error.message)
        return
      }

      if (httpStatus === 500) {
        toast.error(
          '서버 에러가 발생하였습니다.\n지속적으로 발생할 경우 고객센터로 문의해 주세요.',
        )
        return
      }

      if (httpStatus === 502 || httpStatus === 503 || httpStatus === 504) {
        toast.error(
          '서버 에러가 발생하였습니다. 인증 문자를 받았더라도 잠시 후 다시 시도해 주세요.',
        )
        return
      }

      throw error
    }
  }

  return (
    <AuthContext.Provider
      value={{
        isAuth: user !== null,
        user,
        login,
        register,
        resetPassword,
        logout,
        refreshAccessToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth 는 반드시 AuthProvider 내부에서 사용되어야 합니다')
  }
  return context
}
