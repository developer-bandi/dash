import { Route } from '@/routes/_authenticated.post.$id'
import { trpcQueryClient } from '@/utils/trpc'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import Button from '@/ui'
import mergeClassnames from '@/utils/mergeClassnames'
import { Bookmark, Heart } from 'lucide-react'

const Buttons = () => {
  const { id: postId } = Route.useParams()
  const queryClient = useQueryClient()

  const { data: engagement } = useQuery(
    trpcQueryClient.community.getPostEngagement.queryOptions({ postId }),
  )

  const { data: post } = useQuery(
    trpcQueryClient.community.get.queryOptions({ id: postId }),
  )

  const likeCount = post?._count.likes ?? 0
  const liked = engagement?.liked ?? false
  const bookmarked = engagement?.bookmarked ?? false

  const toggleLikeMutation = useMutation(
    trpcQueryClient.community.togglePostLike.mutationOptions(),
  )
  const toggleBookmarkMutation = useMutation(
    trpcQueryClient.community.toggleBookmark.mutationOptions(),
  )

  const invalidateEngagement = () => {
    void queryClient.invalidateQueries({
      queryKey: trpcQueryClient.community.getPostEngagement.queryKey({
        postId,
      }),
    })
  }

  const invalidatePost = () => {
    void queryClient.invalidateQueries({
      queryKey: trpcQueryClient.community.get.queryKey({ id: postId }),
    })
  }

  const handleToggleLike = () => {
    toggleLikeMutation.mutate(
      { postId },
      {
        onSuccess: () => {
          invalidateEngagement()
          invalidatePost()
        },
      },
    )
  }

  const handleToggleBookmark = () => {
    toggleBookmarkMutation.mutate(
      { postId },
      { onSuccess: invalidateEngagement },
    )
  }

  return (
    <div className="flex gap-2 mb-6 justify-center">
      <Button
        onClick={handleToggleLike}
        variant="outline"
        disabled={toggleLikeMutation.isPending}
        aria-label={liked ? '좋아요 취소' : '좋아요'}
        aria-pressed={liked}
        className="gap-1.5"
      >
        <Heart
          className={mergeClassnames(
            'size-4',
            liked && 'fill-red-500 text-red-500',
          )}
        />
        <span>{likeCount}</span>
      </Button>
      <Button
        onClick={handleToggleBookmark}
        variant="outline"
        disabled={toggleBookmarkMutation.isPending}
        aria-label={bookmarked ? '북마크 취소' : '북마크'}
        aria-pressed={bookmarked}
      >
        <Bookmark
          className={mergeClassnames(
            'size-4',
            bookmarked && 'fill-primary text-primary',
          )}
        />
      </Button>
    </div>
  )
}

export default Buttons
