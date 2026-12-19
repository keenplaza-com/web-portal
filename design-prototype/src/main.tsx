import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { MotionConfig } from 'motion/react'
import '@fontsource-variable/anek-latin/wdth.css'
import '@fontsource-variable/bricolage-grotesque' // logo wordmark only
// kvcl's CSS is a full Tailwind build: it is loaded inside a low-priority cascade layer (index.css)
// so it can never override MUI or this prototype's styles.
import './index.css'
import { theme } from './theme'
import { Shell } from './Shell'
import { Home } from './Home'
import { BuilderPage, FashionPage, Features, MerchantPage, OrdersPage, Platform, Pricing, ProductsPage, RentalPage, TenantPage, UseCases } from './Pages'
import { System } from './System'
import { Previews } from './Previews'

// Render once the bundled font is in (capped at 800 ms), so a font swap can't shift the page.
const fonts = ["400 1em 'Anek Latin Variable'", "650 1em 'Anek Latin Variable'", "800 1em 'Bricolage Grotesque Variable'", "500 1em 'Bricolage Grotesque Variable'"].map((f) => document.fonts.load(f))
Promise.race([Promise.all(fonts), new Promise((r) => setTimeout(r, 800))]).finally(() =>
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MotionConfig reducedMotion="user">
        <HashRouter>
          <Routes>
            <Route element={<Shell />}>
              <Route index element={<Home />} />
              <Route path="platform" element={<Platform />} />
              <Route path="features" element={<Features />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="use-cases" element={<UseCases />} />
              <Route path="concepts/merchant" element={<MerchantPage />} />
              <Route path="concepts/products" element={<ProductsPage />} />
              <Route path="concepts/orders" element={<OrdersPage />} />
              <Route path="concepts/store-builder" element={<BuilderPage />} />
              <Route path="storefront/tenant" element={<TenantPage />} />
              <Route path="storefront/fashion" element={<FashionPage />} />
              <Route path="storefront/rental" element={<RentalPage />} />
              <Route path="system" element={<System />} />
              <Route path="previews" element={<Previews />} />
            </Route>
          </Routes>
        </HashRouter>
      </MotionConfig>
    </ThemeProvider>
  </StrictMode>
))
