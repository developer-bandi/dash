import { Route } from '@/routes/_authenticated.post.list'

const useSelectCategory = () => {
  const { category, keyword } = Route.useSearch()
  const navigate = Route.useNavigate()

  const selectCategory = (nextCategory: string) => {
    void navigate({
      search: {
        category: nextCategory || undefined,
        keyword,
      },
    })
  }

  return { category, selectCategory }
}

export default useSelectCategory
