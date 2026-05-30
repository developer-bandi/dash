import { useAppForm } from '@/form'
import { trpcQueryClient } from '@/utils/trpc'
import { useQuery } from '@tanstack/react-query'
import { useParams } from '@tanstack/react-router'
import Title from '@/ui/Typography/Title'
import { Textarea } from '@/ui/Textarea/Textarea'
import Button from '@/ui/Button/Button'

const Comment = () => {
  const { id } = useParams({ from: '/_authenticated/post/$id' })

  const { data } = useQuery(
    trpcQueryClient.community.listComments.queryOptions({ postId: id }),
  )

  const form = useAppForm({
    defaultValues: {
      content: '',
    },
    onSubmit: ({ value }) => {
      console.log(value)
    },
  })

  return (
    <div>
      <Title level={3}>댓글</Title>
      <form onSubmit={form.handleSubmit}>
        {/* <Textarea
          value={form.getValues().content}
          onChange={(e) => form.setValue('content', e.target.value)}
        /> */}
        <Button type="submit">댓글 등록</Button>
      </form>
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
    </div>
  )
}

export default Comment
