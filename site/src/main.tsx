import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { currentPath } from './lib/routes'
import './index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Root element missing')

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (root.dataset.prerendered === currentPath()) hydrateRoot(root, app)
else createRoot(root).render(app)
