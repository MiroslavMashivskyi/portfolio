import Config from './config'
import Shared from './shared'
import { text, msg, on, el, fire, show, hide } from './utils'
import { Sprite, draw as drawSprite } from './sprite'
import { Case, update as updateCase } from './case'

const VIEW_OFFS = 765
const LINK_PREFIX = 'Link'  // a line of the project text that starts with it is a link
const TEXT_Y = 250          // y of the first text line (see draw())
const LINE_H = 30           // distance between text lines (see utils.text())

export function Texts() {
  const w = Config.width
  const t = {
    texts: [
      ['hi', '[ About ]', 0, 900, 350],
      ['p1', '[ Logi Options+ - Logitech devices configuration app ]', 120, 1750, w],
      ['p2', '[ Enterprise healthcare platform - under NDA ]', 900, 2500, w],
      ['p3', '[ UnitedHealthcare - healthcare services UI ]', 1750, 3520, w],
      ['p4', '[ Procore Documents & Specs - construction platform ]', 2565, 4105, w],
      ['p5', '[ ConnectWise BM Ticketing - IT service software ]', 3355, 4855, w],
      ['p6', '[ HireVue - digital recruitment platform ]', 4155, 5750, w],
      ['end1','', 5860, 7220, w],
      ['end2','', 7200, 8560, w],
      ['end3','', 15960, 17160, w]
    ],
    photo: Sprite(...Config.photo),
    linkEls: createLinkEls(),
    starCase: Case(),
    menuEls: Array.from(el(Config.linksDiv).querySelectorAll('a')),
    curMenu: null
  }
  on(el(Config.linksDiv), 'click', onProject.bind(null, t))

  return t
}

export function draw(t) {
  const offs = Shared.offsX
  const texts = t.texts
  const l = texts.length
  const font = Config.textFont
  const col = Config.prjColor
  const ftCol = Config.footerColor

  for (let i = 0; i < l; i++) {
    const line = texts[i]
    if (offs >= line[2] && offs <= line[3]) {
      text(line[1], line[4] + line[2] - offs, 160, font, col)
      text(msg(line[0]), line[4] + line[2] - offs, 250, font, col, (s, x, y, idx) => {
        const lines = msg(line[0])
        const stack = lines.findIndex(l => l.startsWith('Stack'))
        const isFooter = i ? stack >= 0 && idx >= stack : idx > lines.length - 3
        text(s, x, y, font, s.startsWith(LINK_PREFIX) ? Config.linkColor : isFooter ? ftCol : Config.frontColor)
      })
    }
  }

  //text(Shared.offsX, 150, 35)

  if (offs >= texts[0][2] && offs <= texts[0][3]) {
    const img = t.photo
    Shared.ctx.fillStyle = Config.grayColor
    Shared.ctx.fillRect(img.x - 1, img.y - 1, img.width + 2, img.height + 2)
    drawSprite(t.photo)
  }
}

export function update(t) {
  t.photo.x = 65 - Shared.offsX
  t.photo.y = 238
  updateLinks(t)
  updateCaseButton(t)
  updateMenu(t)
}

// The canvas can't have links, so every project with a public page gets a transparent <a>
// that lies over its "Link" line and moves together with the text.
function createLinkEls() {
  const stage = el(Config.stageQuery)
  const els = {}
  for (const id in Config.projectLinks) {
    const a = document.createElement('a')
    a.className = 'project-link'
    a.href = Config.projectLinks[id]
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.style.display = 'none'
    stage.appendChild(a)
    els[id] = a
  }
  return els
}

function updateLinks(t) {
  const ctx = Shared.ctx
  ctx.font = Config.textFont
  for (const line of t.texts) {
    const a = t.linkEls[line[0]]
    if (!a) continue
    const lines = msg(line[0])
    const idx = lines.findIndex(s => s.startsWith(LINK_PREFIX))
    const x = line[4] + line[2] - Shared.offsX
    const width = idx < 0 ? 0 : ctx.measureText(lines[idx]).width
    if (idx < 0 || x + width <= 0 || x >= Config.width) { hide(a); continue }
    a.style.left = `${x}px`
    a.style.top = `${TEXT_Y + idx * LINE_H - 16}px`
    a.style.width = `${width}px`
    show(a)
  }
}

// The button of the STAR case follows the end of the HireVue "Link" line
function updateCaseButton(t) {
  const line = t.texts.find(l => l[0] === 'p6')
  const lines = msg('p6')
  const idx = lines.findIndex(s => s.startsWith(LINK_PREFIX))
  Shared.ctx.font = Config.textFont
  const x = line[4] + line[2] - Shared.offsX + Shared.ctx.measureText(lines[idx]).width + 24
  updateCase(t.starCase, x, TEXT_Y + idx * LINE_H - 19, Config.width)
}

// Highlights the menu item of the section the user is looking at. A section becomes
// current when its text has moved to the left half of the screen ('hi' is current from the start).
function updateMenu(t) {
  const offs = Shared.offsX
  let cur = null
  for (const line of t.texts) {
    if (!/^(hi|p\d+)$/.test(line[0])) continue
    const from = line[0] === 'hi' ? line[2] : line[2] + Config.width / 2
    if (offs >= from && offs <= line[3]) cur = line[0]
  }
  if (cur === t.curMenu) return
  t.curMenu = cur
  t.menuEls.forEach(a => a.classList.toggle('active', a.innerText === cur))
}

function onProject(t, e) {
  const p = e.target.innerText
  const l = t.texts.length
  for (let i = 0; i < l; i++) {
    const line = t.texts[i]
    if (line[0] === p) {
      fire('offs', !line[2] ? 0 : line[2] + VIEW_OFFS)
      break
    }
  }
  e.preventDefault()
}