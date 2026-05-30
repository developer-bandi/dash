import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/unauth/login/Page'

export const Route = createFileRoute('/_unauth/login')({
  component: Page,
})
