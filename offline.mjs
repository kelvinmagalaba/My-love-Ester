// Package the production build as a private, single-file keepsake.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { extname } from 'node:path'
const mime = {
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
}
const data = (path) => 'data:' + mime[extname(path)] + ';base64,' + readFileSync(path).toString('base64')
const folder = 'dist/assets/'
const files = readdirSync(folder)
const source = (ext) => readFileSync(folder + files.find((f) => f.endsWith(ext)), 'utf8')
let html = readFileSync('dist/index.html', 'utf8')
let js = source('.js'),
  css = source('.css')
for (const file of files.filter((f) => f.includes('.woff')))
  css = css.replaceAll('./' + file, data(folder + file))
for (const file of readdirSync('public')) {
  if (!mime[extname(file)]) continue
  const asset = data('dist/' + file)
  css = css.replaceAll('../' + file, asset)
  js = js.replaceAll('./' + file, asset)
  html = html.replaceAll('./' + file, asset)
}
if (
  /url\((?!["']?(data:|%23))/.test(css) ||
  /\.\/(easter|calvin|portrait|moonlight|petals|seal|midnight)\./.test(js)
)
  throw new Error('External asset reference')
html = html
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(
    '</body>',
    () => '<script type="module">' + js.replaceAll('</script', '<\\/script') + '</script></body>',
  )
writeFileSync(process.argv[2] || '../Forever-Us-Easter-Calvin-2027.html', html)
