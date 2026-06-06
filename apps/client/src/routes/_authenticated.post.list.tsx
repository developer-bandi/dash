import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import Page from '@/views/auth/post/list/Page'

const searchSchema = z.object({
  category: z.string().optional(),
  keyword: z.string().optional(),
})

export const Route = createFileRoute('/_authenticated/post/list')({
  validateSearch: searchSchema,
  component: Page,
})
