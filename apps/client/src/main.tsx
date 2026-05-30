import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { AuthProvider } from './auth'
import { getQueryClient } from './utils/queryClient'
import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from '@/ui/sonner'
import { useAuth } from './auth'
import { RouterProvider } from '@tanstack/react-router'
import router from './router'

const queryClient = getQueryClient()

const rootElement = document.getElementById('root')!

const App = () => {
  const auth = useAuth()
  return <RouterProvider router={router} context={{ auth }} />
}

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)

  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <App />
        </AuthProvider>
        <Toaster />
      </QueryClientProvider>
    </StrictMode>,
  )
}
