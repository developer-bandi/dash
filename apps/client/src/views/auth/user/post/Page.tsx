import PostList from './sections/PostList'

const Page = () => {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">내 게시글</h1>
      <PostList />
    </div>
  )
}

export default Page
