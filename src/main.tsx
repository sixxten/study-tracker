import { StrictMode } from 'react'
import '@mantine/core/styles.css'
import '@mantine/dates/styles.css'
import { QueryClient, QueryClientProvider} from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { MantineProvider } from '@mantine/core'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const queryClient =  new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider>
      <QueryClientProvider client = {queryClient}>
        <BrowserRouter>
          <App />
        </BrowserRouter> 
      </QueryClientProvider>
    </MantineProvider>
    
  
  </StrictMode>,
)
