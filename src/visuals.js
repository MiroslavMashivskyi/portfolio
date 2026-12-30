// Screenshots and simplified diagrams of the projects
import Config from './config'
import Shared from './shared'
import { msg } from './utils'
import { ASSETS, ASSET_NAMES } from './assets'

const Y = 562
const SHIFT = 100  // to the right of the text start, so the standing fox doesn't cover the labels
const H = 195
const FONT = '16px Ubuntu Mono, monospace'
const SMALL_FONT = '15px Ubuntu Mono, monospace'
const PANEL = 'rgba(8, 12, 24, .85)'
const BOX = '#22304a'
const DIM = '#7c8aa5'

const VISUALS = {
  p1: actionPicker,
  p2: (x, w) => flow(x, w, 'Delivery process', ['Requirements', 'UI|development', 'Testing', 'Release']),
  p4: coverage,
  p5: (x, w) => flow(x, w, 'My work in BM Ticketing',
    ['Requirements|analysis', 'Feature|research', 'React|components', 'PDF|documents'],
    'Team: 17 people, about 200 across all teams'),
  p6: accessibility
}

export function draw(v) {
  for (const line of v.texts) {
    const visual = VISUALS[line[0]]
    if (!visual) continue
    const x = line[4] + line[2] - Shared.offsX + SHIFT
    // the right edge of the panel is the right edge of the project text
    const w = textWidth(line[0]) - SHIFT
    if (x >= Config.width || x + w <= 0) continue
    rect(x, Y, w, H, PANEL)
    visual(x, w)
  }
}

// width of the longest line of the project text
function textWidth(id) {
  Shared.ctx.font = Config.textFont
  return Math.round(Math.max(...msg(id).map(s => Shared.ctx.measureText(s).width)))
}

// two parts of the screenshot: the mouse buttons and the list of action categories.
// The whole screenshot would be too small to read
function actionPicker(x) {
  const img = ASSETS[ASSET_NAMES.ActionPickerPath]
  const ctx = Shared.ctx
  ctx.imageSmoothingEnabled = true  // the screenshot is scaled down
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, 0, 255, 240, 225, x + 12, Y + 10, 195, 183)
  ctx.drawImage(img, 444, 322, 448, 372, x + 222, Y + 6, 230, 191)
  ctx.imageSmoothingEnabled = false
}

// boxes connected with arrows. '|' splits the label of a box into two lines
function flow(x, w, title, steps, footer = '') {
  const gap = 20
  const bw = (w - 40 - gap * (steps.length - 1)) / steps.length
  label(title, x + 20, Y + 30, DIM)
  steps.forEach((step, i) => {
    const bx = x + 20 + i * (bw + gap)
    rect(bx, Y + 48, bw, 90, BOX)
    rect(bx, Y + 48, bw, 4, Config.linkColor)
    step.split('|').forEach((s, row) => label(s, bx + bw / 2, Y + 91 + row * 22, Config.frontColor, SMALL_FONT, 'center'))
    i && label('\u2192', bx - gap / 2, Y + 101, Config.linkColor, FONT, 'center')
  })
  label(footer, x + 20, Y + 172)
}

function coverage(x, w) {
  label('Unit test coverage', x + 20, Y + 30, DIM)
  bar(x + 20, Y + 80, w - 40, 'Before', 36, '36%', DIM)
  bar(x + 20, Y + 130, w - 40, 'After', 83, '83%', Config.linkColor)
}

function accessibility(x, w) {
  label('App accessibility', x + 20, Y + 30, DIM)
  bar(x + 20, Y + 70, w - 40, 'Score', 90, '90%+', Config.linkColor)
  label('VPAT issues \u2192 fixes \u2192 accessibility over 90%', x + 20, Y + 150, Config.frontColor)
}

function bar(x, y, w, name, percent, value, color) {
  const bw = w - 125  // the name takes 70px on the left, the value 55px on the right
  label(name, x, y + 20)
  rect(x + 70, y, bw, 30, BOX)
  rect(x + 70, y, bw * percent / 100, 30, color)
  label(value, x + 85 + bw, y + 20)
}

function rect(x, y, w, h, color) {
  Shared.ctx.fillStyle = color
  Shared.ctx.fillRect(Math.round(x), y, w, h)
}

function label(s, x, y, color = Config.frontColor, font = FONT, align = 'left') {
  const ctx = Shared.ctx
  ctx.fillStyle = color
  ctx.font = font
  ctx.textAlign = align
  ctx.fillText(s, x, y)
  ctx.textAlign = 'left'
}
