import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/auth/user/info/Page'

export const Route = createFileRoute('/_authenticated/user/info')({
  component: Page,
})
