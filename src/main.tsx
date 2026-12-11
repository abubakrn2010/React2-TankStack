import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'antd/dist/reset.css'
import App from './App'
// import { store } from '../src/Store/Store'
// import { Provider } from 'react-redux'
// import { store2 } from './Store/Store2'





createRoot(document.getElementById('root')!).render(
  <StrictMode>
  {/* <Provider store={store2}> */}
      <App />
    {/* </Provider> */}
  </StrictMode>,
)