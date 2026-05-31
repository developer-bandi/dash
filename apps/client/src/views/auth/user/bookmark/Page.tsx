import BookmarkList from './sections/BookmarkList'

const Page = () => {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">북마크</h1>
      <BookmarkList />
    </div>
  )
}

export default Page
