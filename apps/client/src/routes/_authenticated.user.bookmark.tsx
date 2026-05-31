import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/auth/user/bookmark/Page'

export const Route = createFileRoute('/_authenticated/user/bookmark')({
  component: Page,
})
