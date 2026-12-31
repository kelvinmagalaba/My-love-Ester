import React, { useState, useRef, useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Heart } from './Elements'
import { useWords } from './language'

const englishPromises = [
  [
    'I’ll listen.',
    'Even on the days I’m tired, I’ll put my phone down. I want to hear what made you smile and what’s still on your mind.',
  ],
  [
    'I’ll be there.',
    'I’ll celebrate every step you take, especially the little ones only the two of us know how hard you worked for.',
  ],
  [
    'I’ll choose you.',
    'Even when we disagree, I’ll remember I’m talking to the woman I love. I’ll hear you out, and when I’m wrong, I’ll say I’m sorry.',
  ],
]
const swahiliPromises = [
  [
    'Nitakusikiliza.',
    'Hata siku nikiwa nimechoka, nitaweka simu pembeni. Nataka kusikia kilichokufurahisha na kile ambacho bado unakifikiria.',
  ],
  [
    'Nitakuwa karibu.',
    'Nitashangilia hatua zako, hata zile ndogo ambazo ni sisi wawili tu tunajua zilivyokugharimu.',
  ],
  [
    'Nitakuchagua.',
    'Hata tukitofautiana, nitakumbuka kwamba wewe ni mpenzi wangu. Nitakusikiliza, na nikikosea nitakuomba msamaha.',
  ],
]

export default function Promises({ reduce }) {
  const t = useWords()
  const vows = t(englishPromises, swahiliPromises)
  const [active, select] = useState(0)
  const root = useRef(),
    pin = useRef()
  useLayoutEffect(() => {
    if (reduce) return
    const media = gsap.matchMedia()
    media.add('(min-height: 600px)', () => {
      const nodes = gsap.utils.toArray('.vow', root.current)
      const thread = root.current.querySelectorAll('.thread span')
      let current = 0,
        fade
      select(0)
      gsap.set(nodes.slice(1), { autoAlpha: 0 })
      pin.current = ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: '+=150%',
        pin: true,
        anticipatePin: 1,
        onUpdate: ({ progress }) => {
          const next = Math.min(2, Math.floor(progress * 3))
          if (next === current) return
          // Complete each transition even if the reader stops between two scroll positions.
          fade?.kill()
          const dir = next > current ? 1 : -1
          fade = gsap
            .timeline({ defaults: { ease: 'power2.out' } })
            .to(
              nodes.filter((_, i) => i !== next),
              { autoAlpha: 0, y: -22 * dir, duration: 0.25 },
              0,
            )
            .fromTo(
              nodes[next],
              { autoAlpha: 0, y: 24 * dir },
              { autoAlpha: 1, y: 0, duration: 0.58 },
              0.22,
            )
            .fromTo(
              nodes[next].querySelector('h3'),
              { filter: 'blur(6px)' },
              { filter: 'blur(0px)', duration: 0.54 },
              0.22,
            )
          current = next
          select(next)
        },
      })
      gsap.to(thread, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=150%', scrub: 0.25 },
      })
      return () => {
        fade?.kill()
        pin.current = null
        gsap.set(nodes, { clearProps: 'transform,visibility,opacity' })
        gsap.set(
          nodes.map((el) => el.querySelector('h3')),
          { clearProps: 'filter' },
        )
      }
    })
    return () => media.revert()
  }, [reduce])
  function go(index) {
    const trigger = pin.current
    if (trigger)
      window.scrollTo({
        top: trigger.start + ((trigger.end - trigger.start) * (index + 0.5)) / 3,
        behavior: 'smooth',
      })
  }
  return (
    <section id="promises" ref={root}>
      <div className="inner">
        <Heart />
        <h2>
          {t('My promises', 'Ahadi zangu')} <em>{t('to you', 'kwako')}</em>
        </h2>
        <div className="vows" aria-live="polite">
          {vows.map(([title, copy], index) => (
            <div className="vow" key={index}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
        <div className="thread" aria-hidden="true">
          <span />
          <Heart simple />
          <span />
        </div>
        <div className="chapters">
          {vows.map(([title], index) => (
            <button
              key={index}
              aria-label={title}
              aria-pressed={index === active}
              onClick={() => go(index)}
            >
              0{index + 1}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
