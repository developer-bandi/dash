import { useAppForm } from '@/form'
import { trpcQueryClient } from '@/utils/trpc'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from '@tanstack/react-router'
import Title from '@/ui/Typography/Title'
import { FieldGroup, FieldSet } from '@/ui/field'
import { zodRequiredString } from '@/utils/zod'

const Comment = () => {
  const { id } = useParams({ from: '/_authenticated/post/$id' })
  const queryClient = useQueryClient()

  const { data } = useQuery(
    trpcQueryClient.community.listComments.queryOptions({ postId: id }),
  )

  const createCommentMutation = useMutation(
    trpcQueryClient.community.createComment.mutationOptions(),
  )

  const form = useAppForm({
    defaultValues: {
      comment: '',
    },
    onSubmit: ({ value }) => {
      const content = value.comment.trim()
      if (!content) return

      return createCommentMutation.mutateAsync(
        {
          postId: id,
          content,
        },
        {
          onSuccess: () => {
            form.setFieldValue('comment', '')
            void queryClient.invalidateQueries({
              queryKey: trpcQueryClient.community.listComments.queryKey({
                postId: id,
              }),
            })
          },
        },
      )
    },
  })

  return (
    <section>
      <Title level={3}>댓글</Title>
      <FieldSet disabled={form.state.isSubmitting}>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            void form.handleSubmit()
          }}
        >
          <FieldGroup className="flex flex-row gap-2 mb-4">
            <form.AppField
              name="comment"
              validators={{
                onChange: zodRequiredString('댓글'),
              }}
              children={(field) => (
                <field.TextFieldWithTextButton
                  placeholder="댓글을 입력하세요"
                  buttonText="댓글 등록"
                  onClickButton={() => void form.handleSubmit()}
                  disabledErrorField={true}
                />
              )}
            />
          </FieldGroup>
        </form>
      </FieldSet>
      <ul className="space-y-3">
        {data?.map((c) => (
          <li key={c.id} className="p-3 border rounded">
            <div className="text-sm text-muted-foreground">
              {c.user?.email ?? '익명'} •{' '}
              {new Date(c.createdAt).toLocaleString()}
            </div>
            <div className="mt-1">{c.content}</div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Comment
