import { useEffect } from 'react'
import { trpcBasicClient } from '@/utils/trpc'
import { Route } from '@/routes/_authenticated.post.$id'

const useIncrementView = () => {
  const { id: postId } = Route.useParams()

  useEffect(() => {
    void trpcBasicClient.community.incrementView.mutate({ postId })
  }, [postId])
}

export default useIncrementView
