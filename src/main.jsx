import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
// Demo mock data (default on). Set VITE_USE_MOCK=false in .env to use the real Laravel API.
if (import.meta.env.VITE_USE_MOCK !== 'false') {
  await import('./mock.js')
}
import App from './App.jsx'
import { LangProvider } from './i18n.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider><App /></LangProvider>
   
  </StrictMode>, 
     
)
