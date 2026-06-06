import { lazy, Suspense } from 'react'
import Button from '@/ui/Button/Button'
import {
  createRootRouteWithContext,
  Link,
  Outlet,
} from '@tanstack/react-router'
import Header from '@/components/Header/Header'

const RouterDevtools = import.meta.env.DEV
  ? lazy(() =>
      import('@tanstack/react-router-devtools').then((module) => ({
        default: module.TanStackRouterDevtools,
      })),
    )
  : null

interface AuthState {
  isAuth: boolean
  user: { id: string; nickname: string; email: string } | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

interface MyRouterContext {
  auth: AuthState
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: () => (
    <div>
      <Header />
      <Outlet />
      {RouterDevtools && (
        <Suspense fallback={null}>
          <RouterDevtools />
        </Suspense>
      )}
    </div>
  ),
  notFoundComponent: function NotFoundComponent() {
    return (
      <main className="flex items-center justify-center flex-col h-[calc(100vh-73px)]">
        <h2 className="text-[150px] font-normal">404</h2>
        <strong className="text-2xl">요청하신 페이지가 없습니다.</strong>
        <p className="mt-2">입력하신 주소를 확인해 주세요.</p>
        <div className="flex gap-2 mt-8">
          <Button asChild>
            <Link to="/">홈으로</Link>
          </Button>
        </div>
      </main>
    )
  },
})
