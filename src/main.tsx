import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

import ErrorBoundary from './components/ErrorBoundary.tsx'
import App from './App.tsx'

import './index.css'

gsap.registerPlugin(ScrollTrigger)

// Environment validation
const requiredEnv = ['VITE_NEWSLETTER_ENDPOINT'];
requiredEnv.forEach(key => {
  if (!import.meta.env[key]) {
    console.warn(`[Config] Missing environment variable: ${key}. Falling back to simulation mode.`);
  }
});

// Global error handler for uncaught errors
window.onerror = function (message, source, lineno, colno, error) {
  console.error('[Global Error]', { message, source, lineno, colno, error })
  return false
}

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event: PromiseRejectionEvent) => {
  console.error('[Unhandled Promise Rejection]', { reason: event.reason as unknown })
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary name="Root Application">
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
