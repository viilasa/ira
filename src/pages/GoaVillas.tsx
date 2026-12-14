import { useEffect, useId, useMemo, useRef, useState } from 'react'
import './goa-villas.css'
import seo from '../data/goaVillasSeo.json'

/* ------------------------------------------------------------------
   Ad landing page — IRA Estates, Benaulim (route: /goa-villas)
   Single job: start a WhatsApp conversation.
------------------------------------------------------------------- */

const WA_NUMBER = '919310485687'
const PHONE_DISPLAY = '+91 93104 85687'
const PHONE_TEL = '+919310485687'

const LOGO = 'https://res.cloudinary.com/ddhhlkyut/image/upload/q_auto/f_auto/v1776102628/ira_nhitnp.svg'

/** Insert a width transform into a Cloudinary URL. */
const cld = (id: string, w: number) =>
  `https://res.cloudinary.com/ddhhlkyut/image/upload/q_auto,f_auto,w_${w}/${id}`

const HERO = 'v1775738313/Cameraview_8_entry_vwa0af.jpg'
const EXTERIOR = 'v1775738315/Cameraview_9_a8qrge.jpg'
const AERIAL = 'v1775738756/Goa_nbxdnw.jpg'

const INTERIORS = [
  { id: 'v1793021711/b_ybtybb_lghq3l.jpg', room: 'Living room' },
  { id: 'v1793021712/dht_tklhak.jpg', room: 'Bedroom' },
  { id: 'v1793021711/hjkf_b5jme9.jpg', room: 'Living room, from the dining table' },
  { id: 'v1793021711/jhyt_isnpx5.jpg', room: 'Guest bedroom' },
  { id: 'v1793021711/feuf_dmrggb.jpg', room: 'Bedroom with garden view' },
  { id: 'v1793021711/edhr_bzvyuf.jpg', room: 'Upper-floor bedroom' },
]

const VIDEO_ID = 'cV0WwcZbcTk'

type Where = 'header' | 'hero' | 'specs' | 'composer' | 'sticky' | 'closing'

function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
}

function track(method: 'whatsapp' | 'call', where: Where) {
  const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag
  g?.('event', 'generate_lead', { method, cta_location: where, page: 'goa-villas' })
}

const DEFAULT_MESSAGE =
  "Hello IRA Estates, I saw your Benaulim pool villas and would like the price list and floor plans."

/* ---------- small pieces ---------- */

function WaIcon() {
  return (
    <svg className="gv-wa-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
      />
    </svg>
  )
}

function WaButton({
  where,
  text = DEFAULT_MESSAGE,
  children = 'Ask on WhatsApp',
  tone = 'ink',
}: {
  where: Where
  text?: string
  children?: React.ReactNode
  tone?: 'ink' | 'ivory'
}) {
  return (
    <a
      className={`gv-btn gv-btn--${tone}`}
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp', where)}
    >
      <WaIcon />
      <span>{children}</span>
    </a>
  )
}

function CallLink({ where, className = 'gv-call' }: { where: Where; className?: string }) {
  return (
    <a className={className} href={`tel:${PHONE_TEL}`} onClick={() => track('call', where)}>
      Call {PHONE_DISPLAY}
    </a>
  )
}

const MOBILE_SHEET = '(max-width: 699px)'

/**
 * A word in the sentence that opens a list of choices.
 * Phones get a bottom sheet with large rows; wider screens get a card under the word.
 * The trigger is an inline span (role="button") so long choices can wrap across lines.
 */
function Blank<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; text: string }[]
  onChange: (v: T) => void
}) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLSpanElement>(null)
  const triggerRef = useRef<HTMLSpanElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()
  const current = options.find((o) => o.value === value)?.text ?? ''

  const close = (returnFocus = true) => {
    setOpen(false)
    if (returnFocus) triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    listRef.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus({ preventScroll: true })

    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)

    const lockScroll = window.matchMedia(MOBILE_SHEET).matches
    const prevOverflow = document.body.style.overflow
    if (lockScroll) document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
      if (lockScroll) document.body.style.overflow = prevOverflow
    }
  }, [open])

  const onTriggerKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
    }
  }

  const onListKey = (e: React.KeyboardEvent) => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? [])
    const i = items.indexOf(document.activeElement as HTMLButtonElement)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const next = e.key === 'ArrowDown' ? Math.min(i + 1, items.length - 1) : Math.max(i - 1, 0)
      items[next]?.focus()
    } else if (e.key === 'Tab') {
      close(false)
    }
  }

  return (
    <span className={`gv-blank${open ? ' is-open' : ''}`} ref={wrapRef}>
      <span
        ref={triggerRef}
        className="gv-blank__trigger"
        role="button"
        tabIndex={0}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`${label}: ${current}. Change`}
        onClick={() => (open ? close() : setOpen(true))}
        onKeyDown={onTriggerKey}
      >
        <span className="gv-blank__text" key={current}>{current}</span>
        <svg className="gv-blank__caret" viewBox="0 0 10 6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </span>

      {open && (
        <>
          <span className="gv-choice__backdrop" aria-hidden="true" onClick={() => close()} />
          <span className="gv-choice" role="dialog" aria-label={label}>
            <span className="gv-choice__label">{label}</span>
            <ul id={listId} ref={listRef} className="gv-choice__list" role="listbox" aria-label={label} onKeyDown={onListKey}>
              {options.map((o) => {
                const selected = o.value === value
                return (
                  <li key={o.value}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      className="gv-choice__option"
                      onClick={() => {
                        onChange(o.value)
                        close()
                      }}
                    >
                      <span>{o.text}</span>
                      {selected && (
                        <svg viewBox="0 0 16 12" aria-hidden="true">
                          <path d="M1.5 6.5l4 4 9-9" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        </svg>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </span>
        </>
      )}
    </span>
  )
}

/* ---------- composer ---------- */

type Size = '4' | '5' | 'any'
type Purpose = 'holiday' | 'invest' | 'live'
type Ask = 'prices' | 'visit' | 'call'

const SIZE_OPTS: { value: Size; text: string }[] = [
  { value: '4', text: '4 bedroom' },
  { value: '5', text: '5 bedroom' },
  { value: 'any', text: '4 or 5 bedroom' },
]
const PURPOSE_OPTS: { value: Purpose; text: string }[] = [
  { value: 'holiday', text: 'a holiday home' },
  { value: 'invest', text: 'an investment' },
  { value: 'live', text: 'a home to live in' },
]
const ASK_OPTS: { value: Ask; text: string }[] = [
  { value: 'prices', text: 'the price list and floor plans' },
  { value: 'visit', text: 'dates to visit the site' },
  { value: 'call', text: 'a time for a video walkthrough' },
]

function Composer() {
  const [size, setSize] = useState<Size>('any')
  const [purpose, setPurpose] = useState<Purpose>('holiday')
  const [ask, setAsk] = useState<Ask>('prices')

  const message = useMemo(() => {
    const s = SIZE_OPTS.find((o) => o.value === size)!.text
    const p = PURPOSE_OPTS.find((o) => o.value === purpose)!.text
    const a = ASK_OPTS.find((o) => o.value === ask)!.text
    return `Hello IRA Estates. I'm looking at a ${s} villa in Benaulim as ${p}. Could you send me ${a}?`
  }, [size, purpose, ask])

  return (
    <section className="gv-composer" aria-labelledby="gv-composer-title">
      <div className="gv-wrap gv-composer__grid">
        <div>
        <h2 id="gv-composer-title" className="gv-composer__title">
          Write to us in one tap.
        </h2>
        <p className="gv-composer__hint">Tap the underlined words to change them.</p>

        <div className="gv-composer__sentence">
          Hello IRA Estates. I’m looking at a{' '}
          <Blank<Size> label="Villa size" value={size} options={SIZE_OPTS} onChange={setSize} /> villa in
          Benaulim as{' '}
          <span className="gv-keep"><Blank<Purpose> label="What the villa is for" value={purpose} options={PURPOSE_OPTS} onChange={setPurpose} />.</span>{' '}
          Could you send me{' '}
          <span className="gv-keep"><Blank<Ask> label="What you would like from us" value={ask} options={ASK_OPTS} onChange={setAsk} />?</span>
        </div>

        <div className="gv-composer__actions">
          <WaButton where="composer" text={message} tone="ivory">
            Send on WhatsApp
          </WaButton>
          <p className="gv-composer__note">
            WhatsApp opens with this message filled in. You can edit it before you send.
          </p>
        </div>
        </div>
        <img
          className="gv-composer__img"
          src={cld(INTERIORS[0].id, 900)}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  )
}

/* ---------- video facade ---------- */

function Walkthrough() {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="gv-video">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
          title="Walkthrough of IRA Estates, Benaulim"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button className="gv-video__poster" onClick={() => setPlaying(true)}>
          <img
            src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
          />
          <span className="gv-video__play">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
            Play the walkthrough
          </span>
        </button>
      )}
    </div>
  )
}

/* ---------- head tags ---------- */

/** Set a <meta>/<link> attribute and return a function that restores the old value. */
function setHead(selector: string, attr: string, value: string, create: () => HTMLElement) {
  let el = document.head.querySelector<HTMLElement>(selector)
  const created = !el
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  const prev = el.getAttribute(attr)
  el.setAttribute(attr, value)
  return () => {
    if (created) el!.remove()
    else if (prev !== null) el!.setAttribute(attr, prev)
  }
}

function useLandingHead() {
  useEffect(() => {
    const prevTitle = document.title
    document.title = seo.title
    const meta = (name: string) => () => Object.assign(document.createElement('meta'), { name })
    const restores = [
      setHead('meta[name="description"]', 'content', seo.description, meta('description')),
      setHead('meta[name="keywords"]', 'content', seo.keywords, meta('keywords')),
      setHead('link[rel="canonical"]', 'href', seo.url, () =>
        Object.assign(document.createElement('link'), { rel: 'canonical' }),
      ),
    ]
    return () => {
      document.title = prevTitle
      restores.forEach((fn) => fn())
    }
  }, [])
}

/* ---------- FAQ ---------- */

function Faq() {
  return (
    <section className="gv-faq gv-wrap" aria-labelledby="gv-faq-title">
      <h2 id="gv-faq-title" className="gv-h2">Questions buyers ask about these South Goa villas</h2>
      <div className="gv-faq__list">
        {seo.faqs.map((f) => (
          <details key={f.q} className="gv-faq__item">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* ---------- page ---------- */

export default function GoaVillas() {
  const heroCtaRef = useRef<HTMLDivElement>(null)
  const [showSticky, setShowSticky] = useState(false)
  useLandingHead()

  useEffect(() => {
    const hero = heroCtaRef.current
    if (!hero) return
    // Show the sticky bar once the hero buttons are scrolled away, but hide it
    // while a section with its own full-size WhatsApp button is on screen.
    const ctaSections = Array.from(document.querySelectorAll('.gv-composer, .gv-closing'))
    let pastHero = false
    const ctaInView = new Set<Element>()
    const update = () => setShowSticky(pastHero && ctaInView.size === 0)

    const heroIo = new IntersectionObserver(([e]) => {
      pastHero = !e.isIntersecting && e.boundingClientRect.top < 0
      update()
    })
    const ctaIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? ctaInView.add(e.target) : ctaInView.delete(e.target)))
        update()
      },
      { rootMargin: '0px 0px -25% 0px' },
    )
    heroIo.observe(hero)
    ctaSections.forEach((s) => ctaIo.observe(s))
    return () => {
      heroIo.disconnect()
      ctaIo.disconnect()
    }
  }, [])

  return (
    <div className="gv">
      <header className="gv-header">
        <img className="gv-header__logo" src={LOGO} alt="IRA Estates" />
        <a
          className="gv-header__wa"
          href={waLink(DEFAULT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp', 'header')}
        >
          <WaIcon />
          <span>WhatsApp</span>
        </a>
      </header>

      <main>
        {/* Hero */}
        <section className="gv-hero">
          <picture className="gv-hero__media">
            <source media="(min-width: 900px)" srcSet={cld(HERO, 2200)} />
            <img src={cld(HERO, 1100)} alt="Private pool villas for sale in Benaulim, South Goa" {...{ fetchpriority: 'high' }} />
          </picture>
          <div className="gv-hero__shade" aria-hidden="true" />
          <div className="gv-hero__body gv-wrap">
            <h1 className="gv-hero__title">
              Pool villas for sale in South Goa, 900&nbsp;m from Benaulim&nbsp;Beach.
            </h1>
            <p className="gv-hero__sub">
              Eight 4 and 5 bedroom private pool villas in Benaulim. The structure is complete.
            </p>
            <div className="gv-hero__ctas" ref={heroCtaRef}>
              <WaButton where="hero" tone="ivory">Get prices on WhatsApp</WaButton>
              <CallLink where="hero" className="gv-call gv-call--light" />
            </div>
          </div>
        </section>

        {/* The short version */}
        <section className="gv-intro gv-wrap">
          <p className="gv-intro__text">
            There are only eight villas on this 3,400&nbsp;sqm site in Benaulim, a coastal
            village in South Goa. Each one has its own pool, its own garden and open-plan rooms
            that face the sea breeze. Prices and possession dates are shared on request.
          </p>
        </section>

        {/* Interiors */}
        <section className="gv-gallery" aria-labelledby="gv-gallery-title">
          <div className="gv-wrap gv-gallery__head">
            <h2 id="gv-gallery-title" className="gv-h2">Inside the villas</h2>
            <p className="gv-gallery__hint">Swipe to see more rooms. Interiors shown are renders.</p>
          </div>
          <ul className="gv-gallery__track">
            {INTERIORS.map((img) => (
              <li key={img.id} className="gv-gallery__item">
                <img
                  src={cld(img.id, 1000)}
                  srcSet={`${cld(img.id, 700)} 700w, ${cld(img.id, 1000)} 1000w, ${cld(img.id, 1500)} 1500w`}
                  sizes="(min-width: 900px) 46vw, 84vw"
                  alt={img.room}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gv-gallery__cap">{img.room}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* What every villa has */}
        <section className="gv-villa gv-wrap" aria-labelledby="gv-villa-title">
          <div className="gv-villa__img">
            <img
              src={cld(EXTERIOR, 1200)}
              srcSet={`${cld(EXTERIOR, 800)} 800w, ${cld(EXTERIOR, 1200)} 1200w, ${cld(EXTERIOR, 1800)} 1800w`}
              sizes="(min-width: 900px) 50vw, 100vw"
              alt="Exterior of a 4 BHK villa with private pool in South Goa"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="gv-villa__copy">
            <h2 id="gv-villa-title" className="gv-h2">Every villa comes with</h2>
            <ul className="gv-list">
              <li>A private pool with its own deck</li>
              <li>A garden landscaped for that villa alone</li>
              <li>4 or 5 bedrooms around open-plan living and dining</li>
              <li>Double-glazed Indo-Portuguese windows with Georgian bars</li>
              <li>A modular kitchen with hob and chimney</li>
              <li>An earthquake-resistant RCC frame on Jindal steel</li>
            </ul>
            <WaButton where="specs" text="Hello IRA Estates, could you send me the full specification and floor plans for the Benaulim villas?">
              Ask for the full specification
            </WaButton>
          </div>
        </section>

        <Composer />

        {/* Walkthrough */}
        <section className="gv-walk gv-wrap" aria-labelledby="gv-walk-title">
          <h2 id="gv-walk-title" className="gv-h2">Walk through the site</h2>
          <Walkthrough />
        </section>

        {/* Location */}
        <section className="gv-place gv-wrap" aria-labelledby="gv-place-title">
          <div className="gv-place__copy">
            <h2 id="gv-place-title" className="gv-h2">Where the villas are in South Goa</h2>
            <dl className="gv-distances">
              <div><dt>Benaulim Beach</dt><dd>900 m</dd></div>
              <div><dt>Martin’s Corner</dt><dd>around the corner</dd></div>
              <div><dt>Colva Beach</dt><dd>10 min drive</dd></div>
              <div><dt>Goa International Airport</dt><dd>35 min drive</dd></div>
            </dl>
          </div>
          <div className="gv-place__img">
            <img
              src={cld(AERIAL, 1200)}
              alt="Aerial view of the IRA Estates villas in Benaulim, South Goa"
              loading="lazy"
              decoding="async"
            />
          </div>
        </section>

        <Faq />

        {/* Closing */}
        <section className="gv-closing">
          <div className="gv-wrap">
            <h2 className="gv-closing__title">Eight homes. Ask while there is still a choice.</h2>
            <div className="gv-closing__ctas">
              <WaButton where="closing">Get prices on WhatsApp</WaButton>
              <CallLink where="closing" />
            </div>
          </div>
        </section>
      </main>

      <footer className="gv-footer gv-wrap">
        <p>IRA Estates, Benaulim, South Goa 403716</p>
        <p className="gv-footer__legal">
          All renders, images and specifications are indicative and may change at the discretion of
          IRA Estates. This page is not an offer or agreement of sale.
        </p>
        <p className="gv-footer__links">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms">Terms &amp; Conditions</a>
        </p>
      </footer>

      {/* Mobile sticky bar */}
      <div className={`gv-sticky${showSticky ? ' is-visible' : ''}`} aria-hidden={!showSticky}>
        <a
          className="gv-sticky__wa"
          href={waLink(DEFAULT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={showSticky ? 0 : -1}
          onClick={() => track('whatsapp', 'sticky')}
        >
          <WaIcon />
          <span>WhatsApp us</span>
        </a>
        <a
          className="gv-sticky__call"
          href={`tel:${PHONE_TEL}`}
          tabIndex={showSticky ? 0 : -1}
          onClick={() => track('call', 'sticky')}
        >
          Call
        </a>
      </div>
    </div>
  )
}
