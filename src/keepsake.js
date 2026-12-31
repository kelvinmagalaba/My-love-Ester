// Typeset the signed text directly on the device. Nothing is sent to a server.
function wrap(ctx, text, maxWidth) {
  const lines = []
  let line = ''
  for (const word of text.split(/\s+/u)) {
    if (line && ctx.measureText(line + ' ' + word).width > maxWidth) {
      lines.push(line)
      line = ''
    }
    if (ctx.measureText(word).width > maxWidth) {
      for (const letter of word) {
        if (ctx.measureText(line + letter).width > maxWidth) {
          lines.push(line)
          line = ''
        }
        line += letter
      }
    } else line += (line ? ' ' : '') + word
  }
  if (line) lines.push(line)
  return lines
}
export async function downloadPromise(text, { title, greeting, signoff, filename }) {
  const seal = new Image()
  seal.src = './seal.webp'
  await Promise.all([seal.decode(), document.fonts.ready])
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1350
  const g = canvas.getContext('2d')
  const red = g.createRadialGradient(540, 670, 190, 540, 685, 885)
  red.addColorStop(0, '#691126')
  red.addColorStop(1, '#0c0306')
  g.fillStyle = red
  g.fillRect(0, 0, 1080, 1350)
  g.strokeStyle = '#d4ab69'
  g.lineWidth = 2
  g.strokeRect(39, 39, 1002, 1272)
  g.fillStyle = '#ffefd4'
  g.fillRect(80, 80, 920, 1190)
  g.lineWidth = 1
  g.strokeStyle = '#bb8551'
  g.strokeRect(100, 100, 880, 1150)
  g.textAlign = 'center'
  g.fillStyle = '#774326'
  g.font = '26px Jost'
  g.fillText(title.toUpperCase().split('').join(' ') + '    ·    2 0 2 7', 540, 184)
  g.fillStyle = '#5c0f22'
  g.font = '78px "Great Vibes"'
  g.fillText(greeting, 540, 326, 772)
  let lines,
    sz = 56
  do {
    g.font = 'italic 500 ' + sz + 'px "Cormorant Garamond"'
    lines = wrap(g, text, 760)
    if (lines.length * sz * 1.24 <= 580) break
    sz -= 1
  } while (sz >= 17)
  g.fillStyle = '#36111a'
  lines.forEach((line, i) => g.fillText(line, 540, 680 + (i - (lines.length - 1) / 2) * sz * 1.24, 768))
  g.fillStyle = '#691126'
  g.font = 'italic 500 38px "Cormorant Garamond"'
  g.fillText(signoff, 540, 1053)
  g.font = '86px "Great Vibes"'
  g.fillText('Easter', 540, 1156)
  g.drawImage(seal, 795, 1040, 132, 132)
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('PNG export unavailable')
  const link = document.createElement('a')
  link.download = filename
  link.href = URL.createObjectURL(blob)
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
}
