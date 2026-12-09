import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { applyStoredColorMode } from '@keenvector/kvcl'
// kvcl first: its bundle is a full Tailwind build, so importing it after this app's
// stylesheet would let its utilities win every tie and break our responsive variants.
import '@keenvector/kvcl/styles.css'
import './index.css'
import { App } from './App'

applyStoredColorMode()

// KeenVector's chat widget (the Keenplaza tenant's chatbot): answers common questions and hands off
// to WhatsApp or a callback. Off when the build names no widget (local dev).
const widget = import.meta.env.VITE_KEENVECTOR_WIDGET_URL as string | undefined
const site = import.meta.env.VITE_KEENVECTOR_SITE as string | undefined
if (widget && site) {
  const s = document.createElement('script')
  s.src = widget
  s.async = true
  s.dataset.site = site
  document.body.appendChild(s)
}

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>
)
