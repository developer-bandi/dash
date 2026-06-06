import { createTRPCClient, httpBatchLink } from '@trpc/client'
import { createTRPCOptionsProxy } from '@trpc/tanstack-react-query'
import type { AppRouter } from 'server/src/routers'
import { getAccessToken } from './accessToken'
import { getQueryClient } from './queryClient'

const queryClient = getQueryClient()

export const trpcBasicClient = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: import.meta.env.VITE_API_URL,
      fetch: (url, options) => {
        return fetch(url, { ...options, credentials: 'include' })
      },
      headers() {
        const token = getAccessToken()
        return {
          ...(token && { Authorization: `Bearer ${token}` }),
        }
      },
    }),
  ],
})

export const trpcQueryClient = createTRPCOptionsProxy<AppRouter>({
  client: trpcBasicClient,
  queryClient,
})
