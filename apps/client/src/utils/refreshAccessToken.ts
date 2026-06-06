import { trpcBasicClient } from './trpc'
import { setAccessToken } from './accessToken'

export const refreshAccessToken = async (): Promise<string | null> => {
  try {
    const response = await trpcBasicClient.auth.refresh.mutate()
    setAccessToken(response.accessToken)
    return response.accessToken
  } catch {
    setAccessToken(null)
    return null
  }
}
