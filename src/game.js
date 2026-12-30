import Shared from './shared'
import Config, { Msgs } from './config'
import { Level, draw as drawLevel, update as updateLevel } from './level'
import { Me, draw as drawMe, update as updateMe } from './me'
import { Texts, draw as drawTexts, update as updateTexts } from './texts'
import { Fps, draw as drawFps } from './fps'
import { draw as drawVisuals } from './visuals'
import { el, ons, text, fn, loadText, addObj, resize, show, clear } from './utils'
import { Sounds, play as playSound } from './sounds'
import { preload } from './assets'

export function Game() {
  const g = {
    pause: false,
    animateFn: null,
    listeners: Array(4),

    srcLink: el(Config.srcQuery),
    linkedinLink: el(Config.linkedinQuery),
    soundBtn: el(Config.soundQuery),
    contentEl: el(Config.contentQuery),
    canvas: el(Config.canvasQuery),
    pages: el(Config.linksDiv)
  }
  const fn = animate.bind(null, g)
  g.animateFn = Config.useSetTimeout ? () => setTimeout(fn, Config.setTimeoutDelay) : () => requestAnimationFrame(fn)
  Shared.ctx = el(Config.canvasQuery).getContext('2d', { willReadFrequently: true, alpha: false })
  Shared.ctx.canvas.width = Config.width
  Shared.ctx.canvas.height = Config.height
  Shared.ctx.fillStyle = Config.frontColor
  Shared.ctx.font = Config.textFont
  Shared.ctx.imageSmoothingEnabled = false
  loadText()

  return g
}

export function run(g) {
  resize()
  preload(onPreload.bind(null, g))
}

export function play(g, p = true) {
  g.pause = !p
  p && animate(g)
}

function onSrc() {
  window.open(Config.src, '_blank').focus()
}

function onLinkedin() {
  window.open(Config.linkedin, '_blank').focus()
}

function onSound(g) {
  const music = Config.sounds.forest
  music.muted = !music.muted
  g.soundBtn.classList.toggle('off', music.muted)
  // music may not have started yet if the browser blocked autoplay
  !music.muted && music.paused && playSound(music, true)
}

function onPreload(g) {
  clear()
  text(Msgs.assetsLoaded, Config.width / 2 - 105, Config.height / 2)
  g.listeners[0] = [window, 'resize', resize]
  g.listeners[1] = [g.srcLink, 'click', onSrc]
  g.listeners[2] = [g.linkedinLink, 'click', onLinkedin]
  g.listeners[3] = [g.soundBtn, 'click', onSound.bind(null, g)]
  ons(g.listeners)
  onPlay(g)
}

function onPlay(g) {
  createObjs()
  show([g.soundBtn, g.srcLink, g.linkedinLink, g.canvas, g.pages])
  startMusic()
  play(g)
}

// Browsers block audio until the user interacts with the page, so if
// autoplay is rejected, the music starts on the first key press or touch.
function startMusic() {
  const music = Config.sounds.forest
  const events = ['keydown', 'pointerdown', 'touchend']
  const onGesture = e => {
    // the sound button handles its own click (otherwise mute would blip the music on)
    if (e.target.closest && e.target.closest(Config.soundQuery)) return
    events.forEach(e => window.removeEventListener(e, onGesture))
    playSound(music, true)
  }
  Promise.resolve(playSound(music, true)).catch(() => {
    events.forEach(e => window.addEventListener(e, onGesture))
  })
}

function createObjs() {
  Shared.sounds = Sounds()

  // Static items. Order is important!
  Shared.objs = []
  const texts = Texts()
  addObj({ draw: drawLevel,  update: updateLevel, o: Level() })
  addObj({ draw: drawVisuals, update: fn,         o: { texts: texts.texts } })  // before 'me': the fox walks in front
  addObj({ draw: drawMe,     update: updateMe,    o: Me(), id: Config.meId })
  addObj({ draw: drawTexts,  update: updateTexts, o: texts })
  addObj({ draw: drawFps,    update: fn,          o: Fps() })
}

function animate(g) {
  if (g.pause) return
  draw()
  update()
  g.animateFn()
}

function draw() {
  clear()
  Shared.objs.forEach(o => o.draw(o.o))
}

function update() {
  !Shared.stop && Shared.objs.forEach(o => o.update(o.o))
}