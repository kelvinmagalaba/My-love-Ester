import React, { useEffect, useRef } from 'react'

// Prepaint the soft falloff once. Every frame only composites small sprites.
function spark() {
  const dot = document.createElement('canvas')
  dot.width = dot.height = 64
  const g = dot.getContext('2d'),
    fill = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  for (const [at, col] of [
    [0, '#fffde0'],
    [0.105, '#ffdf94'],
    [0.18, '#ffc763a8'],
    [0.4, '#ff982833'],
    [1, '#ff8e2900'],
  ])
    fill.addColorStop(at, col)
  g.fillStyle = fill
  g.fillRect(0, 0, 64, 64)
  return dot
}

const petals = [
  // x, y, scale relative to the short edge, rotation, texture, depth
  [0.073, 0.32, 0.096, -0.6, 0, 1],
  [0.22, 0.2, 0.041, 0.7, 1, 0.6],
  [0.157, 0.57, 0.06, 1.7, 2, 0.8],
  [0.036, 0.79, 0.144, 0.1, 3, 1.4],
  [0.28, 0.77, 0.036, -0.9, 1, 0.64],
  [0.81, 0.284, 0.072, 0.7, 2, 1],
  [0.807, 0.485, 0.048, -0.6, 0, 0.75],
  [0.955, 0.65, 0.12, -0.55, 1, 1.28],
  [0.74, 0.818, 0.065, -1.1, 3, 0.8],
  [0.97, 0.09, 0.047, -0.9, 3, 0.6],
  [0.68, 0.105, 0.027, 0.8, 2, 0.46],
  [0.32, 0.44, 0.02, -0.6, 1, 0.4],
  [0.069, 0.051, 0.032, 0.4, 1, 0.5],
  [0.58, 0.78, 0.02, 1.5, 0, 0.4],
  [0.18, 0.88, 0.025, 0.9, 3, 0.5],
]

export default function Atmosphere({ scene, reduce }) {
  const ref = useRef()
  useEffect(() => {
    const c = ref.current,
      g = c.getContext('2d'),
      light = spark(),
      rose = new Image()
    let w,
      h,
      small,
      dust,
      time = 0,
      mx = 0,
      my = 0,
      tx = 0,
      ty = 0,
      frame,
      previous = 0,
      last = '',
      next = 0
    let showers = [],
      soft,
      bank = 1,
      petalAlpha = 1
    const random = Math.random,
      tau = Math.PI * 2
    function size() {
      w = innerWidth
      h = innerHeight
      small = w < 720
      const ratio = Math.min(devicePixelRatio, small ? 1.35 : 1.65)
      c.width = w * ratio
      c.height = h * ratio
      g.setTransform(ratio, 0, 0, ratio, 0, 0)
      dust = Array.from({ length: small ? 85 : 218 }, () => ({
        x: random(),
        y: random(),
        z: 0.16 + random() ** 2,
        phase: random() * tau,
      }))
      if (reduce) draw(0)
    }
    function burst(x, y, power, age = 0, heart = false) {
      const count = (small ? 50 : 92) * power,
        particles = []
      for (let j = 0; j < count; j++) {
        const a = (tau * j) / count,
          speed = (0.28 + random() ** 0.42 * 0.86) * Math.min(w, h) * 0.19 * power
        let vx = Math.cos(a) * speed,
          vy = Math.sin(a) * speed
        // The finale lets a tap paint a ring of sparks in the shape of a heart.
        if (heart) {
          const r = Math.min(w, h) * 0.009 * (0.96 + random() * 0.08)
          vx = 16 * Math.sin(a) ** 3 * r
          vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * r
        }
        particles.push([vx, vy, random() * 0.65 + 1.04, random() * tau])
      }
      showers.push({ x, y, start: time - age, particles })
    }
    function glint(x, y, r, alpha) {
      g.globalAlpha = Math.max(0, Math.min(1, alpha))
      g.drawImage(light, x - r, y - r, r * 2, r * 2)
    }
    function fireworks(finale) {
      if (time > next) {
        bank = 1 - bank
        const x = 0.105 + random() * 0.16
        burst(
          w * (bank ? x : 1 - x),
          h * (0.17 + random() * (small ? 0.13 : 0.27)),
          (0.76 + random() * 0.45) * (finale ? 1.12 : 0.9),
        )
        next = time + (finale ? 0.82 : 1.21) + random() * 0.32
      }
      showers = showers.filter((show) => time - show.start < 2.9)
      for (const { x, y, start, particles } of showers) {
        let t = time - start
        if (t < 0) continue
        if (t < 0.65) glint(x, y, 84 * (t + 0.44), (0.65 - t) * 1.15)
        for (const [vx, vy, life, p] of particles) {
          const progress = t / (life * 1.73)
          if (progress >= 1) continue
          const f = 1 - Math.exp(-t * 2.08),
            dx = x + vx * f,
            dy = y + vy * f + 17 * t * t
          const a = Math.sqrt(1 - progress) * (0.8 + 0.2 * Math.cos(p + 16 * t)) * (finale ? 1 : 0.9)
          // Sample the same ballistic path a fraction of a second earlier for a curved tail.
          const past = Math.max(0, t - 0.19),
            spread = 1 - Math.exp(-past * 2.08)
          g.globalAlpha = a * 0.64
          g.beginPath()
          g.moveTo(dx, dy)
          g.quadraticCurveTo(
            dx - vx * (1 - f) * 0.19,
            dy - vy * (1 - f) * 0.19 - t * 3.2,
            x + vx * spread,
            y + vy * spread + 17 * past * past,
          )
          g.stroke()
          glint(dx, dy, 5.2 + life * 1.6, a)
        }
      }
    }
    function draw(ms) {
      time += previous ? Math.min((ms - previous) * 0.001, 0.05) : 0
      previous = ms
      mx += (tx - mx) * 0.038
      my += (ty - my) * 0.038
      g.clearRect(0, 0, w, h)
      const mode = scene.current,
        finale = mode === 'final'
      g.globalCompositeOperation = 'lighter'
      g.strokeStyle = '#f8c37d'
      g.lineWidth = 0.85
      if (mode !== last) {
        showers = []
        next = time + 1.96
        if (!reduce && (mode === 'hero' || finale)) {
          burst(w * 0.16, h * 0.29, 1.08, -0.38)
          burst(w * 0.84, h * 0.23, 0.95, -0.94)
        }
        last = mode
      }
      if (!reduce && (mode === 'hero' || finale)) fireworks(finale)
      const quiet = mode !== 'intro' && mode !== 'hero' && !finale
      petalAlpha += ((quiet ? 0 : 1) - petalAlpha) * 0.072
      if (mode === 'letter') {
        for (let i = 0; i < (small ? 15 : 32); i++) {
          const phase = i * 2.4 + time * 0.16
          const rx = Math.min(w * 0.435, h * 0.33),
            ry = rx * 0.68
          glint(
            w / 2 + rx * Math.cos(phase),
            h * 0.56 + ry * Math.sin(phase) + Math.cos(phase * 4) * 13,
            4 + 3 * Math.sin(i),
            0.38 + 0.35 * Math.cos(i + time * 1.3),
          )
        }
      }
      for (const d of dust) {
        const x = w * d.x + Math.sin(time * 0.27 + d.phase) * 15 * d.z + mx * 22 * d.z
        const y = (((d.y * h - time * (2 + 6 * d.z) + my * 15 * d.z) % h) + h) % h
        const a = (0.56 + 0.4 * Math.sin(d.phase + time * (0.5 + d.z))) * Math.min(1, d.z + 0.24)
        glint(x, y, (1.4 + 5.3 * d.z) * (small ? 0.82 : 1), a * (quiet ? 0.45 : 0.97))
      }
      g.globalCompositeOperation = 'source-over'
      if (petalAlpha > 0.01 && rose.naturalWidth) {
        const sw = rose.naturalWidth / 2,
          sh = rose.naturalHeight / 2
        for (let j = 0; j < (small ? 9 : petals.length); j++) {
          const [u, v, s, rot, index, z] = petals[j]
          const offset = time * 0.017 * z
          const ypos = ((v + offset + 0.12) % 1.24) - 0.12
          const a = time * 0.48 + j * 2
          let x =
            w * (small ? (u < 0.5 ? u * 0.56 : 1 - (1 - u) * 0.56) : u) +
            Math.sin(a) * w * 0.016 * z +
            mx * 32 * z
          let y = h * ypos + Math.sin(a * 0.76) * 9 * z + my * 24 * z
          const r = Math.min(w * 1.24, h) * s
          g.save()
          g.translate(x, y)
          g.rotate(rot + 0.55 * Math.sin(a * 0.83) + time * 0.07 * z)
          g.scale(0.68 + 0.32 * Math.cos(a), 0.8 + 0.2 * Math.sin(a * 0.57))
          g.globalAlpha = petalAlpha * Math.min(1, z + 0.09)
          g.drawImage(
            z > 1.2 && soft ? soft : rose,
            (index % 2) * sw,
            Math.floor(index / 2) * sh,
            sw,
            sh,
            -r / 2,
            -r / 2,
            r,
            r,
          )
          g.restore()
        }
      }
      g.globalAlpha = 1
      if (!reduce) frame = requestAnimationFrame(draw)
    }
    function move(e) {
      tx = e.clientX / w - 0.5
      ty = e.clientY / h - 0.5
    }
    function tap(e) {
      if (
        !reduce &&
        scene.current === 'final' &&
        !e.target.closest('button,dialog') &&
        showers.length < 8
      )
        burst(e.clientX, e.clientY, 1, 0, true)
    }
    function visibility() {
      cancelAnimationFrame(frame)
      if (!document.hidden && !reduce) {
        previous = 0
        frame = requestAnimationFrame(draw)
      }
    }
    document.addEventListener('visibilitychange', visibility)
    size()
    rose.onload = () => {
      soft = document.createElement('canvas')
      soft.width = rose.naturalWidth
      soft.height = rose.naturalHeight
      const ctx = soft.getContext('2d')
      ctx.filter = 'blur(9px)'
      ctx.drawImage(rose, 0, 0)
      if (reduce) draw(0)
    }
    rose.src = './petals.webp'
    if (!reduce) {
      frame = requestAnimationFrame(draw)
      window.addEventListener('pointermove', move)
      window.addEventListener('pointerdown', tap)
    }
    window.addEventListener('resize', size)
    return () => {
      document.removeEventListener('visibilitychange', visibility)
      cancelAnimationFrame(frame)
      rose.onload = null
      window.removeEventListener('resize', size)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', tap)
    }
  }, [reduce, scene])
  return <canvas className="air" aria-hidden="true" ref={ref} />
}
