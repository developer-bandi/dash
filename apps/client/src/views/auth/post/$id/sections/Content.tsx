import useGetPost from '../hooks/useGetPost'

const Content = () => {
  const { data: post } = useGetPost()

  if (!post) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        게시글을 찾을 수 없습니다.
      </p>
    )
  }

  return (
    <>
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <div className="text-sm text-muted-foreground mb-4">
        [{post.board ?? 'GENERAL'}] 작성일:{' '}
        {new Date(post.createdAt).toLocaleString()} • 조회수: {post.views}
      </div>
      <p className="mb-6 break-words">{post.content}</p>
    </>
  )
}

export default Content
