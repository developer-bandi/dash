import { Button } from '@/components';
import { createRootRouteWithContext, Outlet, useRouter } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

interface AuthState {
    isAuth: boolean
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
            <Outlet />
            <TanStackRouterDevtools />
        </div>
    ),
    notFoundComponent: () => {
        const { history, navigate } = useRouter()

        return <>
            <header className='py-5 px-12 text-sm text-center border-b flex justify-between'>
                <div className='text-2xl font-bold text-primary'>DASH</div>
            </header>
            <main className='flex items-center justify-center flex-col h-[calc(100vh-73px)]'>
                <h2 className='text-[150px] font-normal'>404</h2>
                <strong className='text-2xl'>요청하신 페이지가 없습니다.</strong>
                <p className='mt-2'>입력하신 주소를 확인해 주세요.</p>
                <div className='flex gap-2 mt-8'>
                    <Button variant="secondary" onClick={() => history.go(-1)}>이전페이지</Button>
                    <Button onClick={() => navigate({ to: "/" })}>홈으로</Button>
                </div>
            </main>
        </>
    }
})