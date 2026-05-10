import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/my-survey/list/Page'

export const Route = createFileRoute('/_authenticated/my-survey/list')({
  component: Page,
})