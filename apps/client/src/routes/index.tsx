import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  beforeLoad: ({ context }) => {
    const isAuth = context.auth.isAuth
    const redirectPath = isAuth ? '/post/list' : '/login'

    throw redirect({
      to: redirectPath,
    })
  },
})
