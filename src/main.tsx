import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from './contexts/ThemeContext'
import { LanguageProvider } from './i18n'
import { arrivedFromSameOrigin, installSiteTransitions } from './lib/site-transitions'

installSiteTransitions()

// Arriving from the other site, a view transition animates to the first frame, so render
// the app synchronously into it (this script then blocks rendering: see vite.config.ts).
// Otherwise render concurrently, which keeps the main thread free.
const root = createRoot(document.getElementById('root')!)
const app = (
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>
)
if (arrivedFromSameOrigin()) flushSync(() => root.render(app))
else root.render(app)
