import { Route } from '@/routes/_authenticated.post.list'
import { trpcQueryClient } from '@/utils/trpc'
import { useQuery } from '@tanstack/react-query'
import { Badge } from '@/ui/badge'
import Title from '@/ui/Typography/Title'

const Items = () => {
  const { category, keyword } = Route.useSearch()
  const { data } = useQuery(
    trpcQueryClient.community.list.queryOptions({
      search: keyword || undefined,
      board: category,
      page: 1,
      pageSize: 10,
      onlyPublished: true,
    }),
  )
  const navigate = Route.useNavigate()
  const goTo = (id: string) => {
    navigate({ to: '/post/$id', params: { id } })
  }

  return (
    <ul className="space-y-4">
      {data?.items.map((p) => (
        <li
          key={p.id}
          className="flex flex-col gap-2 border-b cursor-pointer py-4"
          onClick={() => goTo(p.id)}
        >
          <Badge variant="secondary">{p.board}</Badge>
          <Title level={4}>{p.title}</Title>
          <p className="line-clamp-2 break-words w-full h-13">
            {p.content}
          </p>{' '}
          <div className="text-sm text-muted-foreground">
            조회수: {p.views} • 작성일: {new Date(p.createdAt).toLocaleString()}
          </div>
        </li>
      ))}
    </ul>
  )
}

export default Items
