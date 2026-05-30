import Category from './sections/Category'
import Search from './sections/Search'
import Items from './sections/Items'

const Page = () => {
  return (
    <div className="max-w-4xl mx-auto py-8 flex flex-col gap-3 mb-4">
      <Category />
      <Search />
      <Items />
    </div>
  )
}

export default Page
