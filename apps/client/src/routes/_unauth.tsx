import { createFileRoute, redirect, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_unauth')({
    beforeLoad: ({ context }) => {
        if (context.auth.isAuth) {
            throw redirect({
                to: '/my-survey/list',
            })
        }
    },
    component: () => {
        return <>
            <header className='py-5 px-12 text-sm text-center border-b flex justify-between'>
                <div className='text-2xl font-bold text-primary'>DASH</div>
            </header>
            <main>
                <Outlet />
            </main>
        </>
    }
})