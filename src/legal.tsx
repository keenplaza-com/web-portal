import { HeroScene } from './hero/HeroScene'
import type { ReactNode } from 'react'
import { CONTACT_PHONE, WHATSAPP_URL } from './Contact'
import { Go, WRAP } from './App'

// Privacy, terms and contact for keenplaza.com. KeenPlaza has no mailbox of its own (keenplaza.com has no
// MX record), so mail goes to KeenVector's support address. The operator details match keenvector.in's
// legal pages (vector/web-portal src/config/site.ts). Every claim must hold today, like the rest of the site.
const LEGAL = {
  operator:
    'KeenVector, a sole proprietorship registered in India (Udyam UDYAM-GJ-09-0082566, which lists KeenPlaza as one of its units)',
  location: 'Gandhinagar, Gujarat 382041, India',
  email: 'support@keenvector.in',
  // Bump a page's date when its text changes. The terms date is also `termsVersion` in core-engine's tenant service.
  updated: { terms: '26 December 2026', privacy: '27 December 2026', contact: '20 December 2026' }
}
const phone = CONTACT_PHONE.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2')
const A = 'font-semibold text-brand-500 underline-offset-2 hover:underline'

const Mail = () => (
  <a href={`mailto:${LEGAL.email}`} className={A}>
    {LEGAL.email}
  </a>
)
const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={A}>
    {children}
  </a>
)

function Page({ title, updated, side, children }: { title: string; updated: string; side?: ReactNode; children: ReactNode }) {
  return (
    <section className={`${WRAP} py-16 md:py-24 ${side ? 'grid items-start gap-12 lg:grid-cols-[1fr_1.05fr]' : ''}`}>
      <div className="max-w-[760px]">
        <h1 className="kp-heading m-0 text-[clamp(38px,5vw,64px)] leading-none">{title}</h1>
        <p className="mt-3 text-sm text-fg-muted">Last updated: {updated}</p>
        <div className="mt-10 grid gap-9 text-[17px] leading-relaxed text-fg-muted">{children}</div>
      </div>
      {side}
    </section>
  )
}

function Part({ heading, id, children }: { heading: string; id?: string; children: ReactNode }) {
  return (
    <section id={id}>
      <h2 className="kp-heading m-0 text-[24px] text-fg">{heading}</h2>
      <div className="mt-2 grid gap-3">{children}</div>
    </section>
  )
}

export function PrivacyPage() {
  return (
    <Page title="Privacy policy" updated={LEGAL.updated.privacy}>
      <p>
        This policy explains what data KeenPlaza collects, why, how long we keep it and the choices you have. KeenPlaza
        is operated by {LEGAL.operator}, {LEGAL.location}. "We" means KeenVector.
      </p>
      <Part heading="Who this policy covers">
        <p>
          <strong>Merchants</strong> are businesses that open a store on KeenPlaza, and their staff.{' '}
          <strong>Shoppers</strong> are people who browse or buy from a merchant's store.
        </p>
        <p>
          Shopper data belongs to the merchant whose store it was given to. The merchant decides how it is used; we
          process it only to run the store for them. As a shopper you can also contact the store directly.
        </p>
      </Part>
      <Part heading="Data we collect">
        <p>
          <strong>Merchant accounts:</strong> name, email, phone number, password (stored only as a hash), business and
          store details, and the Razorpay keys a merchant connects for online payments.
        </p>
        <p>
          <strong>Shopper accounts and orders:</strong> name, email, phone number, delivery addresses, carts, orders,
          returns and the messages about them.
        </p>
        <p>
          <strong>Sign in with Google or Facebook:</strong> if you choose it, we receive your name and email address
          from that provider. We do not receive your password and do not post anything for you.
        </p>
        <p>
          <strong>Payments:</strong> online payments go through the merchant's own Razorpay account. Card, UPI and bank
          details are entered with Razorpay, not us; we receive only the payment status and reference.
        </p>
        <p>
          <strong>Callback requests:</strong> the name, WhatsApp number, business and city you leave in the form on this
          site.
        </p>
        <p>
          <strong>Usage data:</strong> log information such as IP address and browser type, used to run, secure and fix
          the service.
        </p>
      </Part>
      <Part heading="How we use data">
        <p>
          Only to run KeenPlaza: showing stores, taking and delivering orders, sending order and sign-in messages,
          support, billing and keeping the service secure. We do <strong>not</strong> sell data, use it for advertising,
          or share one merchant's shoppers with another merchant.
        </p>
      </Part>
      <Part heading="Who we share data with">
        <p>
          <strong>The merchant</strong> whose store you use, for your orders with them.
        </p>
        <p>
          <strong>Razorpay</strong>, for online payments on the merchant's account, under{' '}
          <Ext href="https://razorpay.com/privacy/">Razorpay's privacy policy</Ext>.
        </p>
        <p>
          <strong>Service providers</strong> that run KeenPlaza for us: Amazon Web Services (servers, databases and file
          storage, in the Sydney region, Australia), Vercel (this website), KeenVector's messaging platform with
          Meta (WhatsApp) for order and sign-in messages, and Google Firebase, which delivers order updates to phones
          that have a store's Android app and allow notifications.
        </p>
        <p>
          <strong>Authorities</strong>, when the law requires it.
        </p>
      </Part>
      <Part heading="How long we keep data">
        <p>
          While the account or store is active. When a merchant closes their store or anyone asks for deletion, we
          delete the data within 30 days, and from backups within a further 90 days, except billing, order and tax
          records the law requires us to keep.
        </p>
      </Part>
      <Part heading="Deleting your data" id="deletion">
        <p>
          Email <Mail /> from the address on your account, or message us on WhatsApp, and say which store or account it
          is. This also covers data we received when you signed in with Google or Facebook. We confirm by email when it
          is done.
        </p>
      </Part>
      <Part heading="Your rights">
        <p>
          You can ask to access, correct or delete your data, or withdraw consent, at any time. We respond within 30
          days. If you are not satisfied, you may complain to the Data Protection Board of India.
        </p>
      </Part>
      <Part heading="Cookies">
        <p>
          We use only what sign-in and the cart need. No advertising cookies. This site loads fonts from Google Fonts,
          which receives your IP address when the page loads.
        </p>
      </Part>
      <Part heading="Changes">
        <p>If we change this policy we update the date above, and tell merchants by email before a material change.</p>
      </Part>
      <Part heading="Contact">
        <p>
          Privacy questions and requests: <Mail />
          {phone ? `, or WhatsApp ${phone}` : ''}.
        </p>
      </Part>
    </Page>
  )
}

export function TermsPage() {
  return (
    <Page title="Terms of service" updated={LEGAL.updated.terms}>
      <p>
        These terms apply to KeenPlaza, operated by {LEGAL.operator}. By opening a store or using the service you agree
        to them for yourself and the business you represent. Shoppers buy from the merchant, not from us: the merchant's
        own terms cover each sale.
      </p>
      <Part heading="The service">
        <p>
          KeenPlaza lets a business run an online store: catalog, stock, offers, GST on orders, cash on delivery and online
          payments through the merchant's own Razorpay account, delivery status and returns.
        </p>
      </Part>
      <Part heading="Your account">
        <p>
          Give accurate business details and keep your login safe. You are responsible for what your staff do in your
          store. Tell us at <Mail /> if you think your account has been misused.
        </p>
      </Part>
      <Part heading="Your store and your customers">
        <p>
          You are the seller. You are responsible for your products, prices, taxes, delivery, returns and refunds, for
          the details the law asks you to show shoppers, and for following the law, including the Consumer Protection
          (E-Commerce) Rules. You own your content and your customers' data and let us process it only to run your
          store, as our{' '}
          <Go to="/privacy" className={A}>
            privacy policy
          </Go>{' '}
          says.
        </p>
        <p>You may not sell anything illegal, counterfeit or unsafe, or use the store to mislead people.</p>
      </Part>
      <Part heading="Payments">
        <p>
          Online payments are taken by Razorpay on your own account and settle to you, under your agreement with
          Razorpay. We do not hold your money.
        </p>
      </Part>
      <Part heading="Fees">
        <p>
          Your first 3 months on KeenPlaza are free. For stores that joined before 26 December 2026, the 3 months start on
          that date. After that, KeenPlaza with KeenVector costs ₹2,500 per month,
          or ₹25,000 per year if you pay by the year. We
          tell you by email before any billing starts. KeenVector message charges are extra, and fees are exclusive of
          applicable taxes.
        </p>
      </Part>
      <Part heading="Suspension and closing">
        <p>
          You can close your store at any time. We may suspend a store that breaks these terms or the law, or puts
          shoppers or the service at risk; where we can, we warn you first. After closing, data is deleted as our
          privacy policy says.
        </p>
      </Part>
      <Part heading="Availability and liability">
        <p>
          We work to keep KeenPlaza running but do not promise it will be uninterrupted or error-free. To the extent the
          law allows, we are not liable for indirect or consequential losses, and our total liability for any claim is
          limited to the fees you paid us in the 12 months before it.
        </p>
      </Part>
      <Part heading="Changes">
        <p>We may update these terms and will tell merchants by email before a material change takes effect.</p>
      </Part>
      <Part heading="Governing law">
        <p>These terms are governed by the laws of India, and the courts of Gandhinagar, Gujarat have jurisdiction.</p>
      </Part>
      <Part heading="Contact">
        <p>
          Questions about these terms: <Mail />.
        </p>
      </Part>
    </Page>
  )
}

export function ContactPage() {
  return (
    <Page title="Contact" updated={LEGAL.updated.contact} side={<HeroScene name="callback" className="mx-auto max-w-[460px] max-lg:-order-1 lg:max-w-none" />}>
      <Part heading="Talk to us">
        <p>
          Email <Mail />
          {phone ? (
            <>
              , call {phone}, or{' '}
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={A}>
                message us on WhatsApp
              </a>
            </>
          ) : null}
          . Want a store? Leave your number in the{' '}
          <Go to="/#contact" className={A}>
            callback form
          </Go>{' '}
          and we call you back within a working day.
        </p>
      </Part>
      <Part heading="Bought from a store?">
        <p>
          Questions about an order, a delivery or a refund go to the store you bought from: its contact details are on
          the store.
        </p>
      </Part>
      <Part heading="Security">
        <p>
          Found a security problem? Email <Mail /> with "Security" in the subject. Please give us a reasonable time to
          fix it before telling anyone else, and do not access other people's data while testing.
        </p>
      </Part>
      <Part heading="Who runs KeenPlaza">
        <p>
          {LEGAL.operator}, {LEGAL.location}.
        </p>
      </Part>
    </Page>
  )
}
