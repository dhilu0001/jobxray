import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Apply saved theme before first paint
try {
  const t = JSON.parse(localStorage.getItem('jx_theme') || '"light"')
  document.documentElement.setAttribute('data-theme', t)
} catch {}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
