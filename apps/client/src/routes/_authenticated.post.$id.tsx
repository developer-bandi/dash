import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/auth/post/$id/Page'

export const Route = createFileRoute('/_authenticated/post/$id')({
  component: Page,
})
