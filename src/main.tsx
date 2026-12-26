import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const SafeApp = App as unknown as () => React.ReactNode

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SafeApp />
  </StrictMode>,
)
