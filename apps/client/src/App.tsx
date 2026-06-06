import { useAuth } from './auth'
import { RouterProvider } from '@tanstack/react-router'
import router from './router'

const App = () => {
  const auth = useAuth()

  return <RouterProvider router={router} context={{ auth }} />
}

export default App
