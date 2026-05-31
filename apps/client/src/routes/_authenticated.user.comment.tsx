import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/auth/user/comment/Page'

export const Route = createFileRoute('/_authenticated/user/comment')({
  component: Page,
})
