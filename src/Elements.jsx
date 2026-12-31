import { useWords } from './language'
import React, { useRef, useState, useEffect, useLayoutEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'

export function Heart({ simple = false }) {
  return (
    <svg
      className={simple ? 'smallHeart' : 'flourish'}
      viewBox={simple ? '0 0 32 32' : '0 0 210 84'}
      fill="none"
      aria-hidden="true"
    >
      {simple ? (
        <path
          stroke="currentColor"
          strokeWidth="1.6"
          d="M16 27C12 24 2 17 2 10.7C2 2 13 1 16 9C19 1 30 2 30 10.7C30 17 20 24 16 27Z"
        />
      ) : (
        <g stroke="currentColor" strokeLinecap="round">
          <path
            pathLength="1"
            strokeWidth="1.4"
            d="M2 57C28 50 46 49 69 59S112 76 129 57C149 35 146 7 128 9C112 11 103 33 101 40C99 17 83 6 72 16C50 38 92 63 107 76C119 61 140 47 151 48C171 47 177 60 208 54"
          />
          <path
            pathLength="1"
            strokeWidth=".85"
            d="M47 53Q70 53 100 77C75 56 58 31 76 17C88 9 100 28 101 39C107 12 132 -6 140 14C151 41 118 63 106 79"
          />
        </g>
      )}
    </svg>
  )
}

export function Magnetic({ children, className = '', ...props }) {
  const x = useMotionValue(0),
    y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 170, damping: 22 }),
    sy = useSpring(y, { stiffness: 170, damping: 22 })
  function move(e) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.x - r.width / 2) * 0.12)
    y.set((e.clientY - r.y - r.height / 2) * 0.22)
  }
  return (
    <motion.button
      {...props}
      className={'magnetic ' + className}
      style={{ x: sx, y: sy }}
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.975 }}
    >
      {children}
    </motion.button>
  )
}

export function Sound() {
  const t = useWords()
  const ref = useRef()
  const [on, set] = useState(false),
    [err, setErr] = useState(false)
  async function toggle() {
    const a = ref.current
    if (!a.paused) {
      a.pause()
      return
    }
    a.volume = 0.55
    try {
      setErr(false)
      await a.play()
    } catch {
      setErr(true)
    }
  }
  return (
    <>
      <audio
        ref={ref}
        loop
        preload="none"
        src="./midnight.mp3"
        onPlaying={() => set(true)}
        onPause={() => set(false)}
      />
      <button
        className={'sound ' + (on ? 'playing' : '')}
        aria-pressed={on}
        aria-label={on ? t('Pause music', 'Sitisha muziki') : t('Play music', 'Cheza muziki')}
        onClick={toggle}
      >
        <span className="wave" aria-hidden="true">
          {[7, 14, 21, 11, 17, 7].map((h, i) => (
            <i key={i} style={{ height: h, animationDelay: -0.24 * i + 's' }} />
          ))}
        </span>
        {err
          ? t('Retry audio', 'Jaribu tena')
          : on
            ? t('Sound on', 'Sauti ipo')
            : t('Sound off', 'Kimya')}
      </button>
    </>
  )
}

export function Modal({ className, close, label, children }) {
  const t = useWords()
  const ref = useRef()
  useLayoutEffect(() => {
    const dialog = ref.current,
      restore = document.activeElement
    dialog.showModal()
    document.documentElement.classList.add('locked')
    return () => {
      dialog.close()
      document.documentElement.classList.remove('locked')
      restore?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={className}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <button className="close round" onClick={close} aria-label={t('Close', 'Funga')}>
        <svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor">
          <path d="M4 4L18 18M4 18L18 4" />
        </svg>
      </button>
      {children}
    </dialog>
  )
}

const photoList = (t) => [
  {
    file: './easter.webp',
    alt: t('Easter peeking over her sunglasses', 'Easter akichungulia juu ya miwani yake'),
    caption: t('That look over your glasses.', 'Ulivyonitazama juu ya miwani.'),
  },
  {
    file: './calvin.webp',
    alt: t('Calvin in a blue shirt', 'Calvin akiwa amevaa shati la bluu'),
    caption: t('You had my attention.', 'Ulinivutia.'),
  },
  {
    file: './portrait.webp',
    alt: t('A black and white portrait of Calvin', 'Picha ya Calvin ya rangi nyeusi na nyeupe'),
    caption: t('I’m still yours.', 'Bado ni wako.'),
  },
]

function Print({ item, index, open }) {
  const t = useWords()
  const x = useSpring(0, { stiffness: 140, damping: 22 }),
    y = useSpring(0, { stiffness: 140, damping: 22 })
  function tilt(e) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((0.5 - (e.clientY - r.top) / r.height) * 8)
    y.set(((e.clientX - r.left) / r.width - 0.5) * 8)
  }
  return (
    <div className="plate">
      <motion.button
        style={{ rotateX: x, rotateY: y }}
        onPointerMove={tilt}
        onPointerLeave={() => {
          x.set(0)
          y.set(0)
        }}
        onClick={() => open(index)}
        aria-label={t('Enlarge photo. ', 'Kuza picha. ') + item.alt}
      >
        <span className="print">
          <span className="crop">
            <span className="shift">
              <img src={item.file} alt={item.alt} loading="lazy" />
            </span>
          </span>
          <span className="enlarge">
            <svg width="19" height="19" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15" />
            </svg>
          </span>
        </span>
        <span className="caption">{item.caption}</span>
      </motion.button>
    </div>
  )
}
function Viewer({ start, close, reduce }) {
  const t = useWords()
  const photos = photoList(t)
  const [i, set] = useState(start)
  const swipe = useRef(null)
  const change = (delta) => set((n) => (n + delta + photos.length) % photos.length)
  function release(e) {
    if (!swipe.current || e.changedTouches.length !== 1) return
    const finger = e.changedTouches[0]
    const dx = finger.clientX - swipe.current.clientX,
      dy = finger.clientY - swipe.current.clientY
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.2)) change(dx < 0 ? 1 : -1)
    swipe.current = null
  }
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'ArrowRight') change(1)
      if (e.key === 'ArrowLeft') change(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  return (
    <Modal className="viewer" label={t('Our memories', 'Kumbukumbu zetu')} close={close}>
      <AnimatePresence mode="wait" initial={true}>
        <motion.figure
          key={i}
          onTouchStart={(e) => (swipe.current = e.touches.length === 1 ? e.touches[0] : null)}
          onTouchEnd={release}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: reduce ? 0 : 0.3 }}
        >
          <img src={photos[i].file} alt={photos[i].alt} />
          <motion.figcaption
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduce ? 0 : 0.16, duration: reduce ? 0 : 0.42 }}
          >
            {photos[i].caption}
          </motion.figcaption>
        </motion.figure>
      </AnimatePresence>
      <div className="switch">
        <button onClick={() => change(-1)}>{t('Previous', 'Iliyopita')}</button>
        <span aria-live="polite">
          {i + 1} / {photos.length}
        </span>
        <button onClick={() => change(1)}>{t('Next', 'Inayofuata')}</button>
      </div>
    </Modal>
  )
}
export function Gallery({ reduce }) {
  const t = useWords()
  const [idx, set] = useState(null)
  return (
    <section id="memories">
      <div className="inner">
        <div className="overline">Easter &amp; Calvin</div>
        <h2>
          {t('Our', 'Kumbukumbu')} <em>{t('memories', 'zetu')}</em>
        </h2>
        <div className="prints">
          {photoList(t).map((item, i) => (
            <Print item={item} index={i} open={set} key={item.file} />
          ))}
        </div>
      </div>
      {idx !== null && <Viewer start={idx} close={() => set(null)} reduce={reduce} />}
    </section>
  )
}
