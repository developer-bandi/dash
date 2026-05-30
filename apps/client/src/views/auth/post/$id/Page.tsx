import { useEffect } from 'react'
import { trpcBasicClient } from '@/utils/trpc'
import { Route } from '@/routes/_authenticated.post.$id'
import Content from './sections/Content'
import Buttons from './sections/Buttons'
import Comment from './sections/Comment'

const Page = () => {
  const { id: postId } = Route.useParams()

  useEffect(() => {
    trpcBasicClient.community.incrementView
      .mutate({ postId })
      .catch(console.error)
  }, [postId])

  return (
    <div className="max-w-3xl mx-auto py-8">
      <Content />
      <Buttons />
      <Comment />
    </div>
  )
}

export default Page
