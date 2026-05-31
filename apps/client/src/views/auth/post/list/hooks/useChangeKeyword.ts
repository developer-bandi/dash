import { useEffect } from 'react'
import { useAppForm } from '@/form'
import { Route } from '@/routes/_authenticated.post.list'
import { useNavigate } from '@tanstack/react-router'

const useChangeKeyword = () => {
  const { category, keyword } = Route.useSearch()
  const navigate = useNavigate({ from: '/post/list' })

  const form = useAppForm({
    defaultValues: {
      keyword: keyword ?? '',
    },
    onSubmit: async ({ value }) => {
      await navigate({
        search: {
          category,
          keyword: value.keyword || undefined,
        },
      })
    },
  })

  useEffect(() => {
    form.setFieldValue('keyword', keyword ?? '')
  }, [keyword, form])

  return form
}

export default useChangeKeyword
