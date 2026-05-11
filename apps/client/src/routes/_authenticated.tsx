import { useAuth } from '@/auth'
import { createFileRoute, redirect, Outlet, Link } from '@tanstack/react-router'


export const Route = createFileRoute('/_authenticated')({
    beforeLoad: ({ context, location }) => {
        if (!context.auth.isAuth) {
            throw redirect({
                to: '/login',
                search: {
                    redirect: location.href,
                },
            })
        }
    },
    component: () => {
        const { logout } = useAuth()
        return <>
            <header className='py-5 px-12 text-sm text-center border-b flex justify-between'>
                <div className='text-2xl font-bold text-primary'>DASH</div>
                <nav>
                    <Link to="/my-survey/list">Dashboard</Link>
                    <Link to="/my-survey/create">Create Survey</Link>
                </nav>
                <div onClick={() => logout()}>
                    유저
                </div>
            </header>
            <main className='bg-[#F7F8FB]'>
                <Outlet />
            </main>
        </>
    }
})