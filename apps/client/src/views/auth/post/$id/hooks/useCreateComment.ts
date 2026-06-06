import { useAppForm } from '@/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { trpcQueryClient } from '@/utils/trpc'
import { Route } from '@/routes/_authenticated.post.$id'

const useCreateComment = () => {
  const { id: postId } = Route.useParams()
  const queryClient = useQueryClient()

  const mutation = useMutation(
    trpcQueryClient.community.createComment.mutationOptions(),
  )

  const form = useAppForm({
    defaultValues: {
      comment: '',
    },
    onSubmit: ({ value }) => {
      const content = value.comment.trim()
      if (!content) return

      return mutation.mutateAsync(
        { postId, content },
        {
          onSuccess: () => {
            form.setFieldValue('comment', '')
            void queryClient.invalidateQueries({
              queryKey: trpcQueryClient.community.listComments.queryKey({
                postId,
              }),
            })
          },
        },
      )
    },
  })

  return form
}

export default useCreateComment
