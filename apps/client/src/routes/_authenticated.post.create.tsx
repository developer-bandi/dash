import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/auth/post/create/Page'

export const Route = createFileRoute('/_authenticated/post/create')({
  component: Page,
})
