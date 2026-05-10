import { createFileRoute } from '@tanstack/react-router'
import Page from "@/views/unauth/register/Page"

export const Route = createFileRoute('/_unauth/register')({
    component: Page,
})
