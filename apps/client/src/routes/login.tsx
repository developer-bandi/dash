import { createFileRoute } from '@tanstack/react-router'
import Page from "@/views/login/Page"

export const Route = createFileRoute('/login')({
  component: Page,
})
