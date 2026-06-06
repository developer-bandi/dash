import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { AuthProvider } from './auth'
import { getQueryClient } from './utils/queryClient'
import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from '@/ui/Sonner/Sonner'
import Suspense from '@/components/Suspense/Suspense'
import App from './App'

const queryClient = getQueryClient()

const rootElement = document.getElementById('root')!

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)

  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <Suspense fallback={<></>}>
          <AuthProvider>
            <App />
          </AuthProvider>
        </Suspense>
        <Toaster />
      </QueryClientProvider>
    </StrictMode>,
  )
}
