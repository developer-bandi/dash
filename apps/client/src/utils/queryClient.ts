import { QueryClient } from '@tanstack/react-query'

const queryClient = new QueryClient()

export const getQueryClient = () => {
  return queryClient
}
