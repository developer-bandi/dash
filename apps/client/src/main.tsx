import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { AuthProvider } from './auth'
import { getQueryClient } from './utils/queryClient'
import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from '@/ui/Sonner/Sonner'
import App from './App'

const queryClient = getQueryClient()

const rootElement = document.getElementById('root')!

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
