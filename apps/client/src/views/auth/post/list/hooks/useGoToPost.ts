import { Route } from '@/routes/_authenticated.post.list'

const useGoToPost = () => {
  const navigate = Route.useNavigate()

  return (id: string) => {
    void navigate({ to: '/post/$id', params: { id } })
  }
}

export default useGoToPost
