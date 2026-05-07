import { createFileRoute } from '@tanstack/react-router'
import Page from "@/views/register/Page"

export const Route = createFileRoute('/register')({
    component: Page,
})