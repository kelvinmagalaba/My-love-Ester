import { Language, useWords } from './language'
import React, { useLayoutEffect, useRef, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionConfig } from 'framer-motion'
import { Gallery, Heart, Magnetic, Sound } from './Elements'
import Atmosphere from './Atmosphere'
import Letter from './Letter'
import Reply from './Reply'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/great-vibes/latin-400.css'
import '@fontsource/jost/latin-400.css'
import Promises from './Promises'
import './style.css'
import './cinema.css'

gsap.registerPlugin(ScrollTrigger)
// Avoid skipping the entire sequence after a background tab resumes.
gsap.ticker.lagSmoothing(500, 33)
ScrollTrigger.config({ ignoreMobileResize: true })
history.scrollRestoration = 'manual'

const englishLinks = [
  ['hero', 'New Year'],
  ['memories', 'Memories'],
  ['letter', 'Love letter'],
  ['promises', 'Promises'],
  ['reply', 'Your promise'],
  ['final', 'Forever'],
]
const swahiliLinks = [
  ['hero', 'Mwaka mpya'],
  ['memories', 'Kumbukumbu'],
  ['letter', 'Barua'],
  ['promises', 'Ahadi zangu'],
  ['reply', 'Ahadi yako'],
  ['final', 'Milele'],
]
function Split({ text, words = false }) {
  return (
    <span aria-label={text}>
      {text.split(' ').map((word, i) => (
        <React.Fragment key={i}>
          {i > 0 ? ' ' : null}
          <span className="word" aria-hidden="true">
            {words
              ? word
              : [...word].map((s, j) => (
                  <span className="char" key={j}>
                    {s}
                  </span>
                ))}
          </span>
        </React.Fragment>
      ))}
    </span>
  )
}
function IconMail() {
  return (
    <svg
      width="23"
      height="20"
      viewBox="0 0 26 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="1" y="2.5" rx="2" width="24" height="17" />
      <path d="m2 4 9 7m4 0 9-7M2 18l7-7m15 7-7-7" />
      <path d="M13 15C5 10 11 7 13 10C15 7 21 10 13 15Z" fill="currentColor" />
    </svg>
  )
}
function Intro({ enter }) {
  const t = useWords()
  return (
    <div className="intro inner">
      <Heart />
      <h1>
        <span className="forever">
          <Split text="Forever" />
        </span>{' '}
        <em>Us</em>
      </h1>
      <div className="overline">{t('New Year 2027', 'Mwaka mpya 2027')}</div>
      <p className="dedication">
        <Split
          text={t('For Easter, with love from Calvin.', 'Kwa Easter, kwa upendo kutoka kwa Calvin.')}
        />
      </p>
      <div className="enter">
        <Magnetic className="goldButton" onClick={enter}>
          <IconMail />
          {t('Enter our story', 'Fungua hadithi yetu')}
        </Magnetic>
      </div>
    </div>
  )
}

function Story({ reduce, replay, jump, notebook }) {
  const t = useWords()
  return (
    <main>
      <section id="hero">
        <div className="inner">
          <div className="overline">{t('1 January 2027', '1 Januari 2027')}</div>
          <h1>
            <Split text={t('Happy New Year,', 'Heri ya mwaka mpya,')} />
            <em>Easter</em>
          </h1>
          <p>
            <Split
              text={t(
                'My first wish for 2027 is a whole year of us.',
                'Ombi langu la kwanza mwaka huu ni kuendelea kuwa nawe.',
              )}
              words
            />
          </p>
        </div>
        <button className="scroll" onClick={() => jump('memories')}>
          {t('Our memories', 'Kumbukumbu zetu')}
          <i />
        </button>
      </section>
      <Gallery reduce={reduce} />
      <Letter reduce={reduce} />
      <Promises reduce={reduce} />
      <Reply reduce={reduce} notebook={notebook} />
      <section id="final">
        <div className="inner">
          <Heart />
          <h2>
            <Split text={t('In every year,', 'Kila mwaka,')} words />
            <br />
            <Split text={t('in every lifetime,', 'katika kila maisha,')} words />
            <br />
            <em>
              <Split text={t('it’s you.', 'ni wewe.')} words />
            </em>
          </h2>
          <p>Forever Us</p>
          <div className="overline">Easter &amp; Calvin</div>
          <Magnetic className="replay" onClick={replay}>
            {t('Replay our story', 'Tazama tena')}
          </Magnetic>
        </div>
      </section>
    </main>
  )
}

function Navigation({ entered, jump, language, setLanguage }) {
  const t = useWords()
  const [open, set] = useState(false)
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') set(false)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  useEffect(() => set(false), [entered])
  return (
    <header>
      {entered ? (
        <button
          className="monogram"
          onClick={() => {
            jump('hero')
            set(false)
          }}
          aria-label={t('Return to the New Year greeting', 'Rudi kwenye salamu za mwaka mpya')}
        >
          C<span>E</span>
        </button>
      ) : (
        <div className="monogram" aria-label={t('Calvin and Easter', 'Calvin na Easter')}>
          C<span>E</span>
        </div>
      )}
      {entered && (
        <nav className={open ? 'expanded' : ''} aria-label={t('Our story', 'Hadithi yetu')}>
          {t(englishLinks, swahiliLinks).map(([id, title]) => (
            <button
              key={id}
              data-link={id}
              onClick={() => {
                set(false)
                jump(id)
              }}
            >
              {title}
            </button>
          ))}
        </nav>
      )}
      <button
        className="language"
        aria-label={t('Switch to Kiswahili', 'Switch to English')}
        onClick={() => {
          setLanguage(language === 'en' ? 'sw' : 'en')
          set(false)
        }}
      >
        <span lang="en">EN</span>
        <i aria-hidden="true" />
        <span lang="sw">SW</span>
      </button>
      <Sound />
      {entered && (
        <button
          aria-expanded={open}
          className="menu"
          aria-label={open ? t('Close menu', 'Funga menyu') : t('Open menu', 'Fungua menyu')}
          onClick={() => set(!open)}
        >
          <span />
          <span />
        </button>
      )}
    </header>
  )
}

function storyMotion() {
  const hero = gsap.timeline({ defaults: { ease: 'power3.out' } })
  hero
    .from('.ocean', { opacity: 0.04, duration: 1.42 }, 0)
    .from('.afterglow', { scale: 0.5, opacity: 0, duration: 1.8 }, 0.14)
    .from('#hero .overline', { opacity: 0, y: 10, duration: 0.6 }, 0.38)
    .from('#hero .char', { yPercent: 46, rotation: 3, opacity: 0, stagger: 0.039, duration: 1.1 }, 0.48)
    .from(
      '#hero em',
      { clipPath: 'inset(-30% 100% -30% -25%)', duration: 1.65, ease: 'power2.inOut' },
      0.72,
    )
    .from(
      '#hero p .word',
      { filter: 'blur(6px)', opacity: 0, y: 12, duration: 0.72, stagger: 0.05 },
      1.24,
    )
    .from('.scroll', { opacity: 0, duration: 0.8 }, 2)
  gsap.to('#hero .inner', {
    yPercent: -26,
    scale: 1.09,
    opacity: 0,
    scrollTrigger: { trigger: '#hero', start: 'top top', end: '80% top', scrub: true },
  })
  gsap.to('.afterglow', {
    yPercent: -25,
    scale: 1.34,
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
  })
  gsap.to('.ocean', {
    yPercent: 6,
    scale: 1.16,
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
  })
  for (const id of ['memories', 'letter', 'promises']) {
    gsap.from('#' + id + ' h2', {
      clipPath: 'inset(0 0 105% 0)',
      y: 42,
      duration: 1.18,
      ease: 'power3.out',
      scrollTrigger: { trigger: '#' + id + ' h2', start: 'top 90%' },
    })
    gsap.from('#' + id + ' .inner', {
      '--line': 0,
      scrollTrigger: { trigger: '#' + id, start: 'top 82%', end: 'top 23%', scrub: true },
    })
  }
  gsap.utils.toArray('.plate').forEach((p, i) => {
    gsap.from(p, {
      clipPath: 'inset(0 0 100% 0)',
      y: 54,
      duration: 1.18,
      delay: innerWidth < 651 ? 0 : [0.1, 0, 0.2][i],
      ease: 'power3.inOut',
      clearProps: 'clipPath,transform',
      scrollTrigger: { trigger: p, start: 'top 95%' },
    })
    gsap.from(p.querySelector('.caption'), {
      opacity: 0,
      y: 13,
      duration: 0.7,
      delay: 0.38,
      scrollTrigger: { trigger: p, start: 'top 85%' },
    })
    gsap.fromTo(
      p.querySelector('.shift'),
      { yPercent: -5, scale: 1.1 },
      {
        yPercent: 5,
        scale: 1,
        scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
  })
  gsap.to('.prints', {
    yPercent: -6,
    scrollTrigger: { trigger: '#memories', start: 'bottom 80%', end: 'bottom top', scrub: true },
  })
  gsap.from('.letterButton', {
    scale: 0.81,
    rotationX: -18,
    y: 70,
    opacity: 0.1,
    ease: 'power2.out',
    scrollTrigger: { trigger: '#letter', start: 'top 80%', end: 'top 15%', scrub: 0.5 },
  })
  gsap
    .timeline({ scrollTrigger: { trigger: '#reply', start: 'top 70%' } })
    .from('.portrait', { clipPath: 'inset(100% 0 0 0)', duration: 1.22, ease: 'power3.inOut' })
    .from('.ask h2', { clipPath: 'inset(-30% 100% -20% -10%)', duration: 1.12 }, 0.32)
    .from(
      '.ask p,.fromCalvin,.ask .magnetic',
      { opacity: 0, y: 15, duration: 0.68, stagger: 0.13 },
      0.74,
    )
  gsap
    .timeline({ scrollTrigger: { trigger: '#final', start: 'top 63%' } })
    .from('#final path', { strokeDashoffset: 1, duration: 1.65 }, 0)
    .from(
      '#final .word',
      { opacity: 0, y: 24, filter: 'blur(5px)', duration: 0.92, stagger: 0.19 },
      0.43,
    )
    .from('#final p', { clipPath: 'inset(-30% 105% -40% -30%)', duration: 1.45 }, 1.86)
    .from('#final .overline,.replay', { opacity: 0, duration: 0.85, stagger: 0.22 }, 2.68)
}

function App() {
  const [language, setLanguage] = useState('en')
  useLayoutEffect(() => {
    document.documentElement.lang = language
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [language])
  const notebook = useRef({ draft: '', sealed: false })
  const [reduce, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])
  const scene = useRef('intro'),
    app = useRef(),
    transition = useRef(false),
    [entered, setEntered] = useState(false)
  function jump(id) {
    const node = document.getElementById(id)
    const target = node?.parentElement.classList.contains('pin-spacer') ? node.parentElement : node
    target?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' })
  }
  function switchScene() {
    if (transition.current) return
    transition.current = true
    const swap = () => {
      window.scrollTo({ top: 0, behavior: 'instant' })
      setEntered((a) => !a)
    }
    if (reduce) {
      swap()
      return
    }
    gsap
      .timeline({ onComplete: swap })
      .to('.curtain', { scaleY: 1, duration: 0.68, ease: 'power3.inOut', overwrite: 'auto' }, 0)
      .to(entered ? '#final .inner' : '.intro', { scale: 1.12, opacity: 0, duration: 0.58 }, 0)
  }
  useLayoutEffect(() => {
    const sections = [...document.querySelectorAll('main section')]
    const track = () => {
      let id = entered ? 'hero' : 'intro'
      for (const node of sections)
        if (node.getBoundingClientRect().top < innerHeight * 0.53) id = node.id
      if (scene.current !== id || app.current.dataset.scene !== id) {
        scene.current = id
        app.current.dataset.scene = id
        document
          .querySelectorAll('nav button')
          .forEach((el) =>
            el.setAttribute('aria-current', el.dataset.link === id ? 'location' : 'false'),
          )
      }
    }
    track()
    const refresh = requestAnimationFrame(() => {
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
      track()
    })
    window.addEventListener('scroll', track, { passive: true })
    const context = gsap.context(() => {
      if (reduce) {
        gsap.set('.curtain', { scaleY: 0 })
        return
      }
      if (transition.current) {
        gsap.fromTo(
          '.curtain',
          { scaleY: 1, opacity: 1, clipPath: 'circle(82% at 50% 50%)' },
          { scaleY: 0, duration: 0.87, ease: 'power3.inOut', clearProps: 'clipPath' },
        )
      } else
        gsap.fromTo(
          '.curtain',
          { opacity: 1, scaleY: 1 },
          {
            opacity: 0,
            duration: 0.75,
            onComplete: () => gsap.set('.curtain', { scaleY: 0, opacity: 1 }),
          },
        )
      if (!entered) {
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('.vista', { opacity: 0, scale: 1.045, duration: 2.28 }, 0.08)
          .from('.bloom', { scale: 0.18, opacity: 0, duration: 2.3 }, 0.21)
          .from('.shore', { yPercent: 3, duration: 2.7 }, 0.12)
          .from('header,.headphones', { opacity: 0, duration: 0.95 }, 0.45)
          .from('.flourish path', { strokeDashoffset: 1, duration: 1.81, ease: 'power2.inOut' }, 0.12)
          .from(
            '.forever .char',
            {
              opacity: 0,
              yPercent: 14,
              filter: 'blur(7px)',
              stagger: 0.065,
              duration: 1.15,
              clearProps: 'filter',
            },
            0.41,
          )
          .from(
            '.intro em',
            { clipPath: 'inset(-30% 110% -30% -25%)', duration: 1.35, ease: 'power2.inOut' },
            0.66,
          )
          .from('.overline', { opacity: 0, '--line': 0, duration: 0.98 }, 1)
          .from('.dedication .char', { opacity: 0, y: 5, duration: 0.42, stagger: 0.026 }, 1.22)
          .from('.enter', { autoAlpha: 0, y: 10, duration: 0.86 }, 1.76)
      } else storyMotion()
    }, app)
    if (transition.current) {
      if (!reduce) gsap.set('.curtain', { opacity: 1 })
      app.current.querySelector('h1')?.setAttribute('tabindex', '-1')
      app.current.querySelector('h1')?.focus({ preventScroll: true })
    }
    transition.current = false
    return () => {
      cancelAnimationFrame(refresh)
      context.revert()
      window.removeEventListener('scroll', track)
    }
  }, [entered, reduce])
  useEffect(() => {
    if (reduce || !matchMedia('(pointer:fine)').matches) return
    const dot = document.querySelector('.cursor')
    const x = gsap.quickTo(dot, 'x', { duration: 0.38, ease: 'power3' }),
      y = gsap.quickTo(dot, 'y', { duration: 0.38, ease: 'power3' })
    const move = (e) => {
      dot.style.opacity = e.target.closest('button') ? '0' : '1'
      x(e.clientX)
      y(e.clientY)
      const background = app.current.querySelector('.landscape')
      background.style.setProperty('--pan', (e.clientX / innerWidth - 0.5) * -1.6 + '%')
      background.style.setProperty('--rise', (e.clientY / innerHeight - 0.5) * -0.8 + '%')
    }
    const hide = () => (dot.style.opacity = 0)
    window.addEventListener('pointermove', move)
    document.addEventListener('mouseleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('mouseleave', hide)
      hide()
      x.tween.kill()
      y.tween.kill()
    }
  }, [reduce])
  return (
    <Language.Provider value={language}>
      <MotionConfig reducedMotion="user">
        <div className={entered ? 'story' : 'opening'} ref={app}>
          <div className="landscape" aria-hidden="true">
            {entered ? (
              <>
                <div className="ocean" />
                <div className="afterglow" />
              </>
            ) : (
              <div className="vista">
                <div className="sky" />
                <div className="shore" />
                <div className="bloom" />
              </div>
            )}
          </div>
          <Atmosphere scene={scene} reduce={reduce} />
          <Navigation language={language} setLanguage={setLanguage} entered={entered} jump={jump} />
          {entered ? (
            <Story notebook={notebook} reduce={reduce} replay={switchScene} jump={jump} />
          ) : (
            <>
              <Intro enter={switchScene} />
              <div className="headphones">
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  strokeWidth="1.6"
                  stroke="currentColor"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M3 16V12a9 9 0 0 1 18 0v4" />
                  <rect x="3" y="12" width="4.6" height="8" rx="2" />
                  <rect x="16.4" y="12" width="4.6" height="8" rx="2" />
                </svg>
                {language === 'en' ? 'Best with headphones' : 'Sikiliza kwa vipokea sauti'}
              </div>
            </>
          )}
          <div className="cursor" />
          <div className="curtain" />
        </div>
      </MotionConfig>
    </Language.Provider>
  )
}
createRoot(document.getElementById('root')).render(<App />)
