import type { ReactNode } from 'react'
import { ContactPage, PrivacyPage, TermsPage } from './legal'
import { FeaturePage } from './FeaturePage'
import { FEATURE_PAGES } from './features'
import { FeaturesPage, HomePage, PricingPage, UseCasesPage } from './pages'
import { Ppt } from './ppt/Ppt'

// Every page of the site. The build writes one HTML file and one sitemap line per entry
// (scripts/prerender.mjs), so a page added here needs nothing else.
export const ROUTES: Record<string, { title: string; description: string; page: () => ReactNode }> = {
  '/': {
    title: 'KeenPlaza — Online store for Indian businesses',
    description: 'KeenPlaza runs your online store: catalog, stock, pricing, payments, orders and returns, built for Indian businesses.',
    page: HomePage
  },
  '/features': {
    title: 'Features — KeenPlaza',
    description: 'Everything KeenPlaza does today: your own store, stock by size and colour, orders, returns, offers, GST, reviews and reports.',
    page: FeaturesPage
  },
  ...Object.fromEntries(
    FEATURE_PAGES.map((f) => [`/features/${f.slug}`, { title: `${f.nav} — KeenPlaza`, description: f.description, page: () => <FeaturePage copy={f} /> }])
  ),
  '/use-cases': {
    title: 'Use cases — KeenPlaza',
    description: 'How a kirana, fashion, electronics, home, beauty or Ayurvedic shop runs its online store on KeenPlaza, from morning to evening.',
    page: UseCasesPage
  },
  '/pricing': {
    title: 'Pricing — KeenPlaza',
    description: 'KeenPlaza with KeenVector is ₹2,500 per month or ₹25,000 per year: your online store and your customer messages. First 3 months free, no card and no setup fee.',
    page: PricingPage
  },
  '/ppt': {
    title: 'Product tour — KeenPlaza',
    description: 'Try a KeenPlaza store in your browser: products, stock, offers, GST, orders, returns, reports and an AI agent, with your own shop name.',
    page: Ppt
  },
  '/privacy': {
    title: 'Privacy policy — KeenPlaza',
    description: 'What data KeenPlaza collects from merchants and shoppers, who it is shared with, how long it is kept and how to have it removed.',
    page: PrivacyPage
  },
  '/terms': {
    title: 'Terms of service — KeenPlaza',
    description: 'The terms for running an online store on KeenPlaza: your account, your sales, payments, fees and how either side can end it.',
    page: TermsPage
  },
  '/contact': {
    title: 'Contact — KeenPlaza',
    description: 'Reach KeenPlaza by e-mail, phone or WhatsApp to open a store, get help with one, or report a security problem.',
    page: ContactPage
  }
}

export const NOT_FOUND_TITLE = 'Page not found — KeenPlaza'
