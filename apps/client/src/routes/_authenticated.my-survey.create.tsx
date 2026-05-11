import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/auth/my-survey/create/Page'

export const Route = createFileRoute('/_authenticated/my-survey/create')({
  component: Page,
})