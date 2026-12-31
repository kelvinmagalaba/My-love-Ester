import { useWords } from './language'
import React, { useRef, useState, useLayoutEffect } from 'react'
import { motion } from 'framer-motion'
import { Heart, Magnetic, Modal } from './Elements'
import { downloadPromise } from './keepsake'

const englishIdeas = [
  'I promise to make time for us, even on our busiest days. I want us to keep laughing together until we forget what we were talking about.',
  'I promise to be someone you can tell the hard things to. I’ll listen, take your hand, and figure it out with you.',
  'I promise to keep flirting with you years from now. I still want to make you smile when my name lights up your phone.',
]
const swahiliIdeas = [
  'Nakuahidi kutenga muda wa kuwa nawe, hata siku zikiwa na shughuli nyingi. Nataka tuendelee kucheka pamoja mpaka tusahau tulikuwa tunazungumzia nini.',
  'Nakuahidi kuwa mtu unayeweza kumwambia hata yale ambayo ni magumu kuyasema. Nitakusikiliza, nitakushika mkono, na tutatafuta njia pamoja.',
  'Nakuahidi kuendelea kukutongoza hata miaka mingi ijayo. Nataka uendelee kutabasamu kila unapoona jina langu kwenye simu yako.',
]

function Pen() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.4"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M3 21 18 6M6 18C5 10 11 3 22 2c0 6-3 10-6 12l-4 .4 1 1.6q-3 2-7 2Z" />
    </svg>
  )
}

export default function Reply({ reduce, notebook }) {
  const t = useWords()
  const ideas = t(englishIdeas, swahiliIdeas)
  const greeting = t('Calvin, my love,', 'Calvin, mpenzi wangu,')
  const signoff = t('With love,', 'Kwa upendo,')
  const title = t('My promise', 'Ahadi yangu')
  const [open, setOpen] = useState(false)
  const [draft, write] = useState(notebook.current.draft)
  const [sealed, setSealed] = useState(notebook.current.sealed)
  const [status, setStatus] = useState('')
  const [idea, setIdea] = useState(0)
  const area = useRef(),
    card = useRef()
  const text = draft.trim()
  const full = greeting + '\n\n' + text + '\n\n' + signoff + '\nEaster ♡'
  function change(value) {
    write(value)
    notebook.current.draft = value
    setStatus('')
  }
  function toggle(value) {
    setSealed(value)
    notebook.current.sealed = value
    setStatus('')
  }
  function suggest() {
    if (text && !ideas.includes(text)) return
    change(ideas[idea])
    setIdea((idea + 1) % ideas.length)
  }
  useLayoutEffect(() => {
    if (!open) return
    const target = sealed ? card.current : area.current
    target?.closest('dialog')?.scrollTo(0, 0)
    target?.focus({ preventScroll: true })
  }, [sealed, open])
  async function download() {
    try {
      await downloadPromise(text, {
        title,
        greeting,
        signoff,
        filename: t('Easter-Promise.png', 'Ahadi-ya-Easter.png'),
      })
      setStatus(
        t(
          'Your card is ready. Check your downloads.',
          'Kadi yako iko tayari. Angalia faili ulizopakua.',
        ),
      )
    } catch {
      setStatus(
        t(
          'Couldn’t download the card. You can still copy your words.',
          'Imeshindikana kupakua kadi. Unaweza kunakili maneno yako.',
        ),
      )
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(full)
      setStatus(t('Promise copied.', 'Umenakili ahadi yako.'))
    } catch {
      const range = document.createRange()
      range.selectNodeContents(card.current)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setStatus(t('Select “Copy” to copy your promise.', 'Chagua “Copy” ili kunakili ahadi yako.'))
    }
  }
  return (
    <section id="reply">
      <div className="inner invitation">
        <div className="portrait">
          <img
            src="./easter.webp"
            alt={t('Easter looking over her sunglasses', 'Easter akitazama juu ya miwani yake')}
            loading="lazy"
          />
          <div className="together">
            C <i>&amp;</i> E
          </div>
        </div>
        <div className="ask">
          <div className="overline">{t('From my heart', 'Kutoka moyoni')}</div>
          <h2>
            <em>Easter,</em>
          </h2>
          <p>
            {sealed
              ? t(
                  'Whenever you read your promise, remember how happy I am to be with you.',
                  'Ukiisoma tena ahadi yako, ukumbuke jinsi ninavyofurahi kuwa na wewe.',
                )
              : t(
                  'If we were holding hands right now, what would you promise me?',
                  'Kama tungekuwa tumeshikana mikono sasa hivi, ungependa kuniahidi nini?',
                )}
          </p>
          <div className="fromCalvin">Calvin</div>
          <Magnetic
            className="goldButton"
            onClick={() => {
              setStatus('')
              setOpen(true)
            }}
            aria-haspopup="dialog"
          >
            {sealed ? <Heart simple /> : <Pen />}
            {sealed
              ? t('Read your promise', 'Soma ahadi yako')
              : t('Write your promise', 'Andika ahadi yako')}
          </Magnetic>
        </div>
      </div>
      {open && (
        <Modal
          className="reading replyDialog"
          label={t('Easter’s promise to Calvin', 'Ahadi ya Easter kwa Calvin')}
          close={() => setOpen(false)}
        >
          {!sealed ? (
            <form
              className="paper stationery"
              onSubmit={(e) => {
                e.preventDefault()
                if (text) toggle(true)
              }}
            >
              <div className="noteTop">
                {title} <Heart simple /> 2027
              </div>
              <label htmlFor="promise">{greeting}</label>
              <textarea
                id="promise"
                ref={area}
                maxLength={420}
                value={draft}
                onChange={(e) => change(e.target.value)}
                placeholder={t('This year, I promise…', 'Mwaka huu, nakuahidi…')}
                rows={5}
                required
              />
              <div className="assist">
                {!text || ideas.includes(text) ? (
                  <button type="button" onClick={suggest}>
                    {text
                      ? t('Try another idea', 'Jaribu mfano mwingine')
                      : t('Give me an idea', 'Nipe wazo la kuanzia')}
                  </button>
                ) : (
                  <span />
                )}
                <span>{draft.length} / 420</span>
              </div>
              <div className="signed">
                {signoff}
                <strong>Easter</strong>
              </div>
              <button className="sealButton" type="submit" disabled={!text}>
                <img src="./seal.webp" alt="" />
                {t('Seal with love', 'Piga muhuri wa moyo')}
              </button>
            </form>
          ) : (
            <div className="ready">
              <motion.div
                className="paper stationery finished"
                initial={{ opacity: 0, y: reduce ? 0 : 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.48 }}
              >
                <div className="noteTop">
                  {title} <Heart simple /> 2027
                </div>
                <div className="message" ref={card} tabIndex={-1}>
                  <h3>{greeting}</h3>
                  <p>{text}</p>
                  <div className="signed">
                    {signoff}
                    <strong>Easter</strong>
                  </div>
                </div>
                <motion.img
                  className="stamp"
                  src="./seal.webp"
                  alt={t('Heart seal', 'Muhuri wa moyo')}
                  initial={{ scale: 1.65, opacity: 0, rotate: -12 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : 0.34 }}
                />
              </motion.div>
              <div className="delivery">
                <a
                  className="goldButton"
                  href={'https://wa.me/?text=' + encodeURIComponent(full)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('Send via WhatsApp', 'Tuma kwa WhatsApp')}
                </a>
                <div className="alternatives">
                  <button onClick={download}>{t('Save card', 'Pakua kadi')}</button>
                  <button onClick={copy}>{t('Copy', 'Nakili')}</button>
                  <button onClick={() => toggle(false)}>{t('Edit', 'Hariri')}</button>
                </div>
                <div role="status">
                  {status ||
                    t(
                      'Choose Calvin in WhatsApp to send him your promise.',
                      'Chagua Calvin kwenye WhatsApp ili kumtumia ahadi yako.',
                    )}
                </div>
              </div>
            </div>
          )}
        </Modal>
      )}
    </section>
  )
}
