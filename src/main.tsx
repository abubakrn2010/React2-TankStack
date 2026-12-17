import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'antd/dist/reset.css'
import App from './App'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'

// import { Provider } from 'react-redux'
// import { store } from './Store/Radux'

  const queryClient = new QueryClient()


createRoot(document.getElementById('root')!).render(
  
  <StrictMode>
    {/* <Provider store={store}> */}
     <QueryClientProvider client={queryClient}>
      <App />
     </QueryClientProvider>
      {/* </Provider> */}
    
  </StrictMode>,
)