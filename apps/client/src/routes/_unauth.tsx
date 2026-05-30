import { createFileRoute, redirect, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_unauth')({
  beforeLoad: ({ context }) => {
    if (context.auth.isAuth) {
      throw redirect({
        to: '/post/list',
      })
    }
  },
  component: () => <Outlet />,
})
