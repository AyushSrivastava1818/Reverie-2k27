import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ErrorBoundary } from './components/Common/ErrorBoundary'
import { installVitePreloadErrorHandler } from './utils/lazyWithRetry'

installVitePreloadErrorHandler()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary label="REVERIE 2K27">
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
