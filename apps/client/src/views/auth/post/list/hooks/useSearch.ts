import { useAppForm } from '@/form'
import { useNavigate } from '@tanstack/react-router'

const useSearch = () => {
  const navigate = useNavigate({ from: '/post/list' })

  const form = useAppForm({
    defaultValues: { category: '', keyword: '' },
    onSubmit: ({ value }) =>
      navigate({
        search: (prev) => ({
          ...prev,
          category: value.category,
          keyword: value.keyword,
        }),
      }),
  })

  return form
}

export default useSearch
