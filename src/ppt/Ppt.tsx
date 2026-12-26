import type { CSSProperties } from 'react'
import { LogoMark, Wordmark } from '@keenvector/kvcl'
import { SIGNUP_URL } from '../App'
import { Deck } from './Deck'
import './ppt.css'
import { useSlides } from './slides'

const LOOK = { '--dk-brand': '#5b3df5', '--dk-soft': '#e9e5fe', '--dk-radius': '8px', '--dk-weight': 650 } as CSSProperties

/** keenplaza.com/ppt: the interactive product tour, full screen and without the site's menu (App.tsx). */
export function Ppt() {
  const slides = useSlides()
  return (
    <div style={LOOK} data-kv-mode="light">
      <Deck
        slides={slides}
        brand={
          <a href="/" aria-label="KeenPlaza home" style={{ gap: 10 }}>
            <LogoMark variant="tile" size={34} />
            <Wordmark />
          </a>
        }
        action={<a className="dk-btn" href={SIGNUP_URL}>Sign up</a>}
      />
    </div>
  )
}
