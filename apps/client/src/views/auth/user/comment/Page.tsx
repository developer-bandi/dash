import CommentList from './sections/CommentList'

const Page = () => {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">내 댓글</h1>
      <CommentList />
    </div>
  )
}

export default Page
