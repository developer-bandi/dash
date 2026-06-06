import { useNavigate } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useAppForm } from '@/form'
import { trpcQueryClient } from '@/utils/trpc'

const useCreatePostForm = () => {
  const navigate = useNavigate()

  const createPostMutation = useMutation(
    trpcQueryClient.community.create.mutationOptions(),
  )

  const form = useAppForm({
    defaultValues: { title: '', content: '', category: '' },
    onSubmit: ({ value }) => {
      return createPostMutation.mutateAsync(
        {
          title: value.title.trim(),
          content: value.content.trim(),
          isDraft: false,
          board: value.category || undefined,
        },
        {
          onSuccess: (post) => {
            void navigate({ to: `/post/${post.id}` })
          },
          onError: (error) => {
            if (!error.data) {
              return toast.error('네트워크 연결을 확인해 주세요.')
            }

            const { requestId } = error.data ?? {}

            if (error.data?.httpStatus === 400) {
              return toast.error(error.message)
            }

            if (error.data?.httpStatus === 401) {
              return toast.error('로그인이 필요합니다.')
            }

            if (
              error.data?.httpStatus === 408 ||
              error.data?.httpStatus === 429 ||
              error.data?.httpStatus === 502 ||
              error.data?.httpStatus === 503 ||
              error.data?.httpStatus === 504
            ) {
              return toast.error(
                `서버 에러가 발생하였습니다. 잠시 후 다시 시도해 주세요. \n 문제가 지속되면 고객센터로 문의해 주세요. (문의 코드: ${requestId})`,
              )
            }

            toast.error(
              `오류가 발생했습니다. 고객센터로 문의해 주세요.\n(문의 코드: ${requestId})`,
            )
          },
        },
      )
    },
  })

  return form
}

export default useCreatePostForm
