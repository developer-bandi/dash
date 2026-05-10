import { createFileRoute } from '@tanstack/react-router'
import Page from "@/views/unauth/find-password/Page"

export const Route = createFileRoute('/_unauth/find-password')({
  component: Page,
})
