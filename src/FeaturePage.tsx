import { Button, Icon } from '@keenvector/kvcl'
import { Go, SIGNUP_URL, WRAP } from './App'
import { FEATURE_PAGES, type FeaturePageCopy } from './features'
import { ContactBand, Faq, H2, PageHero } from './pages'

/**
 * A picture of the real app (scripts/screens.mjs). On a phone it keeps a readable size and scrolls
 * sideways inside its frame, starting past the admin's side menu (256 of the picture's 1280 px, so 144 of 720).
 */
function Screen({ file, alt, admin }: { file: string; alt: string; admin?: true }) {
  return (
    <figure className="m-0">
      <div tabIndex={0} role="group" aria-label="Screenshot, scrolls sideways" className="overflow-x-auto rounded-[18px] border border-line-strong bg-white">
        <div className={admin ? 'overflow-hidden max-md:w-[576px]' : undefined}>
          <img src={`/screens/${file}`} alt={alt} width={1280} height={800} loading="lazy" className={`block h-auto w-full min-w-[720px] ${admin ? 'max-md:-ml-36' : ''}`} />
        </div>
      </div>
      <figcaption className="mt-3 text-[15px] text-fg-muted">
        <span aria-hidden="true">{alt}. </span>Sample data.
      </figcaption>
    </figure>
  )
}

/** One page under /features: what it is, how it works, everything in it, questions, and the other areas. */
export function FeaturePage({ copy }: { copy: FeaturePageCopy }) {
  return (
    <>
      <PageHero lines={[copy.head]} text={copy.intro} scene={copy.slug === 'online-store' ? 'store' : undefined}>
        <Button as="a" href={SIGNUP_URL} size="lg">
          Start your store
        </Button>
        <Button as="a" href="#contact" size="lg" variant="outline">
          Request a callback
        </Button>
      </PageHero>

      <section className="bg-page pb-20 md:pb-28">
        <div className={`${WRAP} grid grid-cols-1 gap-12`}>
          {copy.screens.map((s) => (
            <Screen key={s.file} {...s} />
          ))}
        </div>
      </section>

      <section className="bg-surface py-20 md:py-28">
        <div className={WRAP}>
          <h2 className={H2}>How it works</h2>
          <ol className="mt-12 grid list-none gap-10 p-0 md:grid-cols-3">
            {copy.steps.map((s, i) => (
              <li key={s} className="border-t border-line pt-5">
                <span className="kp-figure text-[44px] leading-none text-brand-500">{i + 1}</span>
                <p className="mt-3 text-[19px] leading-relaxed">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-page py-20 md:py-28">
        <div className={WRAP}>
          <h2 className={H2}>What you get</h2>
          <ul className="mt-10 grid list-none gap-x-12 p-0 md:grid-cols-2">
            {copy.features.map((f) => (
              <li key={f} className="flex gap-3 border-b border-line py-4 text-[17px]">
                <Icon name="check" size={20} className="mt-0.5 flex-none text-brand-500" /> {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface py-20 md:py-28">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1.4fr]`}>
          <h2 className={H2}>Questions</h2>
          <Faq items={copy.faq} />
        </div>
      </section>

      <section className="bg-page py-16 md:py-20">
        <nav aria-label="Other features" className={WRAP}>
          <h2 className="kp-heading m-0 text-[30px]">More in KeenPlaza</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {FEATURE_PAGES.filter((f) => f.slug !== copy.slug).map((f) => (
              <Go key={f.slug} to={`/features/${f.slug}`} className="rounded-full border-[1.5px] border-line-strong px-5 py-2.5 text-[15px] font-semibold text-fg no-underline hover:border-fg">
                {f.nav}
              </Go>
            ))}
          </div>
        </nav>
      </section>

      <ContactBand />
    </>
  )
}
