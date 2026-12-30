// The STAR case: a tooltip that opens from a button next to the HireVue link
import Shared from './shared'
import { el, on, show, hide } from './utils'

const CLOSE_DIST = 150  // walking this far away closes the tooltip

export function Case() {
  const c = {
    btn: el('.case-btn'),
    tip: el('.case-tip'),
    openedAt: null  // Shared.offsX at the moment of opening, null if closed
  }
  on(c.btn, 'click', () => c.openedAt === null ? open(c) : close(c))
  on(c.tip.querySelector('.close'), 'click', () => close(c))
  on(window, 'keydown', e => e.code === 'Escape' && close(c))

  return c
}

// x, y: where the button has to be (in canvas pixels)
export function update(c, x, y, width) {
  const visible = x + c.btn.offsetWidth > 0 && x < width
  c.btn.style.left = `${x}px`
  c.btn.style.top = `${y}px`
  c.btn.style.display = visible ? '' : 'none'
  c.openedAt !== null && Math.abs(Shared.offsX - c.openedAt) > CLOSE_DIST && close(c)
}

function open(c) {
  c.openedAt = Shared.offsX
  show(c.tip)
  c.btn.setAttribute('aria-expanded', 'true')
}

function close(c) {
  c.openedAt = null
  hide(c.tip)
  c.btn.setAttribute('aria-expanded', 'false')
}
