import { useWords } from './language'
import React, { useRef, useState, useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { Modal, Heart } from './Elements'

import { SplitText } from 'gsap/SplitText'
gsap.registerPlugin(SplitText)

function Message({ reduce }) {
  const t = useWords()
  const note = useRef()
  useLayoutEffect(() => {
    if (reduce) return
    const root = note.current
    const context = gsap.context(() => {
      SplitText.create(root.querySelectorAll('p'), {
        type: 'lines',
        autoSplit: true,
        linesClass: 'ink',
        onSplit(self) {
          return gsap
            .timeline()
            .from('h3', { clipPath: 'inset(-30% 100% -30% -10%)', duration: 0.75 }, 0.22)
            .from(
              self.lines,
              {
                opacity: 0,
                clipPath: 'inset(-20% 100% -25% -5%)',
                duration: 0.82,
                stagger: 0.22,
                ease: 'sine.out',
              },
              0.68,
            )
            .from('footer,.smallHeart', { opacity: 0, y: 6, stagger: 0.23, duration: 0.5 }, '>-.18')
        },
      })
    }, root)
    return () => context.revert()
  }, [reduce])
  return (
    <article ref={note} className="paper loveNote">
      <time dateTime="2027-01-01">{t('1 January 2027', '1 Januari 2027')}</time>
      <h3>{t('My dearest Easter,', 'Easter mpenzi wangu,')}</h3>
      <p>
        {t(
          'You know that photo where you’re looking over your sunglasses? I can almost hear you asking, “What?” And I’m smiling at my phone trying to think of a better answer than “I just wanted to look at you.”',
          'Unaikumbuka ile picha yako ukiwa unachungulia juu ya miwani? Ni kama nakusikia ukiniuliza, “Vipi?” Halafu najikuta natabasamu huku naangalia simu. Ningekujibu tu, “Nilitaka kukuangalia.”',
        )}
      </p>
      <p>
        {t(
          'I love you, Easter. When something good happens to me, half the joy is getting to tell you. Sometimes I’m still in the middle of it and I’m already thinking about how you’ll laugh.',
          'Nakupenda, Easter. Jambo zuri likinitokea, sehemu ya furaha yangu ni kukusimulia. Wakati mwingine hata kabla halijaisha, tayari nawaza utakavyocheka.',
        )}
      </p>
      <p>
        {t(
          'This year, I want more ordinary evenings with you. Tell me the long version of your day. I want the little details you think I won’t care about.',
          'Mwaka huu natamani tupate muda zaidi wa kukaa pamoja jioni. Nisimulie siku yako yote, hata yale madogo unayodhani hayatanivutia.',
        )}
      </p>
      <p>
        {t(
          'And when you’re too tired to talk, come sit beside me. I love the quiet with you, too.',
          'Na ukichoka hata kuongea, njoo ukae karibu yangu. Napenda pia tunapokaa kimya pamoja.',
        )}
      </p>
      <p>{t('Happy New Year, my love.', 'Heri ya mwaka mpya, mpenzi wangu.')}</p>
      <footer>
        {t('With all my love,', 'Wako daima,')}
        <strong>Calvin</strong>
      </footer>
      <Heart simple />
    </article>
  )
}

export default function Letter({ reduce }) {
  const t = useWords()
  const env = useRef(),
    timeline = useRef(),
    button = useRef()
  const [reading, setReading] = useState(false)
  useLayoutEffect(() => {
    const context = gsap.context(() => {
      timeline.current = gsap
        .timeline({ paused: true, onComplete: () => setReading(true) })
        .to('.inner h2,.overline,.openText', { opacity: 0, duration: 0.42 }, 0)
        .to('.wax', { scale: 1.16, y: 8, rotation: -7, duration: 0.26, ease: 'power2.out' }, 0)
        .to('.wax', { y: 48, autoAlpha: 0, duration: 0.25 })
        .to(
          '.flap',
          { rotationX: 178, transformOrigin: '50% 0%', duration: 1.02, ease: 'power2.inOut' },
          0.32,
        )
        .to('.envelope', { yPercent: 17, duration: 0.84 }, 0.36)
        .set('.flap', { zIndex: 1 }, 0.8)
        .to('.peek', { yPercent: -80, duration: 0.84, ease: 'power2.inOut' }, 1)
        .to('.pocket', { yPercent: 64, autoAlpha: 0, duration: 0.58 }, 1.46)
        .to('.peek', { scale: 1.17, yPercent: -36, duration: 0.53, ease: 'sine.inOut' }, 1.84)
    }, env)
    return () => context.revert()
  }, [])
  function open() {
    if (reading || timeline.current.isActive()) return
    if (reduce) setReading(true)
    else {
      const bounds = env.current.getBoundingClientRect()
      if (bounds.top > innerHeight * 0.12 || bounds.bottom < innerHeight * 0.83)
        env.current.scrollIntoView({ block: 'center', behavior: 'smooth' })
      timeline.current.restart()
    }
  }
  function close() {
    setReading(false)
    timeline.current.pause(0)
    button.current.focus({ preventScroll: true })
  }
  return (
    <section id="letter" ref={env}>
      <div className="inner">
        <div className="overline">{t('For Easter', 'Kwa Easter')}</div>
        <h2>
          {t('A love', 'Barua ya')} <em>{t('letter', 'mapenzi')}</em>
        </h2>
        <button
          ref={button}
          className="letterButton"
          onClick={open}
          aria-label={t('Open your letter', 'Fungua barua yako')}
          aria-haspopup="dialog"
        >
          <span className="envelope" aria-hidden="true">
            <span className="pocket base" />
            <span className="peek paper">
              <span>{t('My dearest Easter,', 'Easter mpenzi wangu,')}</span>
              <Heart simple />
              <i>{t('Yours, Calvin', 'Wako, Calvin')}</i>
            </span>
            <span className="pocket fold left" />
            <span className="pocket fold right" />
            <span className="pocket fold front" />
            <span className="pocket flap">
              <span className="outside" />
              <span className="lining" />
            </span>
            <img className="wax" width="106" height="106" src="./seal.webp" alt="" />
          </span>
          <span className="openText">{t('Open your letter', 'Fungua barua yako')}</span>
        </button>
      </div>
      {reading && (
        <Modal
          label={t('Calvin’s letter to Easter', 'Barua ya Calvin kwa Easter')}
          className="reading"
          close={close}
        >
          <Message reduce={reduce} />
        </Modal>
      )}
    </section>
  )
}
