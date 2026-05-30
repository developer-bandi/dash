import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/auth/user/post/Page'

export const Route = createFileRoute('/_authenticated/user/post')({
  component: Page,
})
