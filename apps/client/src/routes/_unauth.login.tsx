import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import Page from '@/views/unauth/login/Page'

const searchSchema = z.object({
  redirect: z.string().optional(),
})

export const Route = createFileRoute('/_unauth/login')({
  validateSearch: searchSchema,
  component: Page,
})
