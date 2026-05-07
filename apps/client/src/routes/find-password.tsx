import { createFileRoute } from '@tanstack/react-router'
import Page from "@/views/find-password/Page"

export const Route = createFileRoute('/find-password')({
  component: Page,
})
