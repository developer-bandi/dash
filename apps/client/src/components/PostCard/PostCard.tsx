import Badge from '@/ui/Badge/Badge'
import Title from '@/ui/Typography/Title'

interface PostCardProps {
  board: string
  title: string
  content: string
  views: number
  createdAt: string | Date
  onClick: () => void
}

const PostCard = ({
  board,
  title,
  content,
  views,
  createdAt,
  onClick,
}: PostCardProps) => {
  return (
    <li
      className="flex flex-col gap-2 border-b cursor-pointer py-4"
      onClick={onClick}
    >
      <Badge variant="secondary">{board}</Badge>
      <Title level={4}>{title}</Title>
      <p className="line-clamp-2 break-words w-full h-13">{content}</p>
      <div className="text-sm text-muted-foreground">
        조회수: {views} • 작성일: {new Date(createdAt).toLocaleString()}
      </div>
    </li>
  )
}

export default PostCard
