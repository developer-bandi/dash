import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

interface AuthState {
    isAuthenticated: boolean
    user: { id: string; username: string; email: string } | null
    login: (username: string, password: string) => Promise<void>
    logout: () => void
}

interface MyRouterContext {
    auth: AuthState
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
    component: () => (
        <div>
            <header className='py-6 px-12 text-sm text-center bg-gray-50 border-b'>
                헤더임
            </header>
            <Outlet />
            <TanStackRouterDevtools />
        </div>
    ),
})