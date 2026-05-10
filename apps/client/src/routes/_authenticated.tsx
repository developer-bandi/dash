import { useAuth } from '@/auth'
import { createFileRoute, redirect, Outlet, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated')({
    beforeLoad: ({ context, location }) => {
        if (!context.auth.isAuthenticated) {
            throw redirect({
                to: '/login',
                search: {
                    redirect: location.href,
                },
            })
        }
    },
    component: () => {
        const { user } = useAuth()
        return <>
            <header className='py-4 px-12 text-sm text-center bg-gray-50 border-b flex justify-between'>
                <div>헤더</div>
                <nav className='flex justify-between'>
                    <ul className='flex gap-4'>
                        <li>
                            <Link to='/my-survey/list'>내 설문</Link>
                        </li>
                        <li>
                            <Link to='/participant-survey/list'>참여한 설문</Link>
                        </li>
                    </ul>
                </nav>
                <div>{user?.email}</div>
            </header>
            <main>
                <Outlet />
            </main>
        </>
    }
})