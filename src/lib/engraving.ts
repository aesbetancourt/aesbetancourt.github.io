// The engraved lines behind the page. It is one drawing for the whole document.
// All values depend on page coordinates only, so no line stops at a section.
// The drawing is split into tiles because browsers limit the canvas size.

const INK = "#5a5f69"
const PITCH = 5.6 // distance between two lines, in px
const STEP = 4 // distance between two points of a line, in px
const TILE_HEIGHT = 1024
const FONTS = ['1em "Old Standard TT"', 'italic 1em "Old Standard TT"', '1em "Alegreya Sans"']
const FONT_TIMEOUT = 2000 // ms
const MOBILE_WIDTH = 760 // keep the same value in index.css
const SLOPE = Math.tan((9 * Math.PI) / 180)
const CROSS_SLOPE = -Math.tan((34 * Math.PI) / 180)

// [page y, left edge as a share of the width, softness of that edge]
type Knot = [number, number, number]

type Layout = {
  width: number
  heroBottom: number
  contactBottom: number
  height: number
  mobile: boolean
  knots: Knot[]
}

const { sin } = Math

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))

function smoothstep(a: number, b: number, v: number) {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

const gauss = (x: number, s: number) => Math.exp((-x * x) / (s * s))

/** Small irregular bend, so that the lines do not look mechanical. */
const wave = (x: number, y: number) =>
  16 * sin(x * 0.0052 + y * 0.0016 + 0.6) +
  9 * sin(x * 0.0094 - y * 0.0031 + 2) +
  5 * sin(x * 0.017 + y * 0.004)

/** Large soft folds, like cloth. Their slope makes the light and the shade. */
function fold(x: number, y: number) {
  const a = x * 0.0046 + y * 0.0021 + 0.9 * sin(y * 0.0023 + 1.2) + 0.5 * sin(x * 0.003)
  return 46 * sin(a) + 20 * sin(a * 2.1 + y * 0.0016 + 0.7) + 9 * sin(x * 0.013 - y * 0.0027)
}

/** Monotone cubic through the knots: the edge has no corners. */
function interpolate(knots: Knot[], y: number, j: 1 | 2) {
  let i = 0
  while (i < knots.length - 2 && y > knots[i + 1][0]) i++
  const slope = (n: number) => {
    const [a, b] = [knots[n], knots[n + 1]]
    return (b[j] - a[j]) / (b[0] - a[0] || 1)
  }
  const tangent = (n: number) => {
    if (n <= 0 || n >= knots.length - 1) return 0
    const [a, b] = [slope(n - 1), slope(n)]
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b)
  }
  const [a, b] = [knots[i], knots[i + 1]]
  const h = b[0] - a[0] || 1
  const t = clamp((y - a[0]) / h)
  const t2 = t * t
  const t3 = t2 * t
  return (
    (2 * t3 - 3 * t2 + 1) * a[j] +
    (t3 - 2 * t2 + t) * h * tangent(i) +
    (-2 * t3 + 3 * t2) * b[j] +
    (t3 - t2) * h * tangent(i + 1)
  )
}

function leftEdge(l: Layout, y: number) {
  const v = interpolate(l.knots, y, 1)
  if (l.mobile) return v
  const start = smoothstep(l.heroBottom + 250, l.heroBottom + 900, y)
  const end = 1 - smoothstep(l.contactBottom - 700, l.contactBottom - 250, y)
  return v + 0.02 * sin(y * 0.0034) * start * end
}

const foldAmount = (l: Layout, y: number) =>
  0.55 + 0.45 * smoothstep(l.heroBottom * 0.5, l.heroBottom + 500, y)

/** Darkness at a point, from 0 (paper) to 1 (solid ink). */
function tone(l: Layout, x: number, y: number, amount: number) {
  const X = x / l.width
  const Y = y / l.heroBottom
  const hero = l.mobile
    ? 0.17 + 0.36 * gauss(X - 0.95, 0.6)
    : (0.11 + 0.5 * gauss(X - 0.86, 0.36) * gauss(Y - 0.62, 0.8)) *
      (1 - 0.5 * gauss(X - 0.585, 0.13) * gauss(Y - 0.22, 0.24))
  const side =
    (0.25 + 0.07 * sin(y * 0.0031 + 0.4) + 0.05 * sin(y * 0.0013)) *
    (l.mobile ? 1.15 : 0.95 + 0.5 * smoothstep(0.68, 1, X))
  const last =
    0.3 + 0.34 * smoothstep(l.contactBottom + 60, l.height, y) * smoothstep(-0.1, 0.9, X + 0.25)

  let t = hero + (side - hero) * smoothstep(l.heroBottom * 0.72, l.heroBottom + 420, y)
  t += (last - t) * smoothstep(l.contactBottom - 200, l.contactBottom + 330, y)
  const slope = (amount * (fold(x + 3, y) - fold(x - 3, y))) / 6
  return clamp(t * (1 + clamp(slope * 2.5, -0.68, 0.95)), 0.085, 0.64)
}

const pageTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY

function measure(): Layout | null {
  const width = document.documentElement.clientWidth
  const hero = document.querySelector<HTMLElement>(".hero")
  const intro = document.querySelector<HTMLElement>(".hero .intro")
  const contact = document.querySelector<HTMLElement>("#contact")
  const links = document.querySelector<HTMLElement>("#contact .links")
  // A frame can start with no width. Wait for a real one.
  if (width < 2 || !hero || !intro || !contact || !links) return null

  const heroBottom = pageTop(hero) + hero.offsetHeight
  const contactBottom = pageTop(links) + links.offsetHeight
  const height = Math.ceil(pageTop(contact) + contact.offsetHeight)
  const mobile = width <= MOBILE_WIDTH
  const [H, C] = [heroBottom, contactBottom]
  let knots: Knot[]

  if (mobile) {
    const introBottom = pageTop(intro) + intro.offsetHeight
    knots = [
      [0, 1.2, 0.2],
      [introBottom - 30, 1.2, 0.3],
      [introBottom + 150, -0.35, 0.35],
      [H - 70, -0.35, 0.35],
      [H + 170, 0.8, 0.2],
    ]
    // The lines go across the page in the gap before each section.
    const gaps = [...document.querySelectorAll("main > section:not(:first-of-type)"), contact]
    for (const y of gaps.map(pageTop)) {
      knots.push([y + 22, 0.8, 0.2], [y + 125, -0.1, 0.42], [y + 232, 0.8, 0.2])
    }
    knots.push([C - 40, 0.8, 0.2], [C + 60, 0.74, 0.3], [C + 230, -0.5, 0.4], [height + 50, -0.6, 0.4])
  } else {
    knots = [
      [0, 0.3, 0.24],
      [H * 0.45, 0.32, 0.24],
      [H * 0.92, 0.43, 0.24],
      [H + 150, 0.61, 0.22],
      [H + 560, 0.68, 0.2],
      [C - 420, 0.68, 0.2],
      [C - 60, 0.62, 0.24],
      [C + 130, 0.36, 0.34],
      [C + 300, -0.42, 0.42],
      [height + 60, -0.5, 0.42],
    ]
  }
  return { width, heroBottom, contactBottom, height, mobile, knots }
}

function placeTile(canvas: HTMLCanvasElement, l: Layout, n: number, tileHeight: number) {
  const top = n * tileHeight
  const h = Math.min(tileHeight, l.height - top)
  canvas.style.cssText = `top:${top}px;width:${l.width}px;height:${h}px`
  return { top, h }
}

function drawTile(canvas: HTMLCanvasElement, l: Layout, n: number, tileHeight: number, scale: number) {
  const { top, h } = placeTile(canvas, l, n, tileHeight)
  canvas.width = Math.round(l.width * scale)
  canvas.height = Math.round(h * scale)
  const g = canvas.getContext("2d")
  if (!g) return
  g.scale(canvas.width / l.width, canvas.height / h)
  g.translate(0, -top)
  g.fillStyle = INK

  const hatch = (slope: number, cross: boolean) => {
    const from = top - 220 - Math.max(0, slope) * l.width
    const to = top + h + 220 + Math.max(0, -slope) * l.width
    for (let b = Math.floor(from / PITCH) * PITCH; b < to; b += PITCH) {
      let upper: [number, number][] = []
      let lower: [number, number][] = []
      const flush = () => {
        if (upper.length > 1) {
          g.beginPath()
          upper.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)))
          for (let i = lower.length - 1; i >= 0; i--) g.lineTo(lower[i][0], lower[i][1])
          g.fill()
        }
        upper = []
        lower = []
      }
      for (let x = -STEP; x <= l.width + STEP; x += STEP) {
        const base = b + slope * x + wave(x, b) * (cross ? 0.8 : 1)
        const outside = base < top - 130 || base > top + h + 130
        const edge = () =>
          Math.min(leftEdge(l, base - 60), leftEdge(l, base), leftEdge(l, base + 60)) - 0.06
        if (outside || x / l.width < edge()) {
          flush()
          continue
        }
        const amount = foldAmount(l, base)
        const y = base - amount * fold(x, base) * 0.42
        let t = tone(l, x, base, amount)
        if (cross) t = clamp((t - 0.36) * 1.25, 0, 0.42)
        const half = (t * PITCH) / 2
        if (cross && half < 0.06) {
          flush()
          continue
        }
        upper.push([x, y - half])
        lower.push([x, y + half])
      }
      flush()
    }
  }
  hatch(SLOPE, false)
  hatch(CROSS_SLOPE, true)

  // Fade the left edge into the paper.
  const mask = document.createElement("canvas")
  mask.width = l.width
  mask.height = Math.ceil(h)
  const m = mask.getContext("2d")
  if (!m) return
  for (let y = 0; y < h; y += 2) {
    const x = leftEdge(l, top + y) * l.width
    const gradient = m.createLinearGradient(x, 0, x + interpolate(l.knots, top + y, 2) * l.width, 0)
    for (const s of [0, 0.2, 0.4, 0.6, 0.8, 1]) {
      gradient.addColorStop(s, `rgba(0,0,0,${smoothstep(0, 1, s)})`)
    }
    m.fillStyle = gradient
    m.fillRect(0, y, l.width, 2)
  }
  g.globalCompositeOperation = "destination-in"
  g.drawImage(mask, 0, top, l.width, Math.ceil(h))
  g.globalCompositeOperation = "source-over"
}

/** First page y that a new layout changes, or null when nothing changed. */
function firstChange(old: Layout | null, l: Layout): number | null {
  if (!old || old.width !== l.width || old.heroBottom !== l.heroBottom) return 0
  const n = Math.min(old.knots.length, l.knots.length)
  let i = 0
  while (i < n && old.knots[i].every((v, j) => Math.abs(v - l.knots[i][j]) < 0.5)) i++
  if (i === n && old.height === l.height && old.knots.length === l.knots.length) return null
  return Math.min(l.knots[Math.max(0, i - 2)][0], Math.min(old.contactBottom, l.contactBottom) - 800)
}

/** Draw the engraving into `host` and keep it in step with the page. Returns a cleanup function. */
export function mountEngraving(host: HTMLElement) {
  let layout: Layout | null = null
  let lastScale = 0
  let pending: number[] = []
  let timer = 0
  let started = false
  let cancelled = false

  const scaleNow = () => Math.min(2, window.devicePixelRatio || 1)

  const render = (n: number, tileHeight: number) => {
    const canvas = host.children[n]
    if (layout && canvas instanceof HTMLCanvasElement) drawTile(canvas, layout, n, tileHeight, lastScale)
  }

  const update = () => {
    if (!started) return
    const next = measure()
    if (!next) return
    const first = !layout
    const scale = scaleNow()
    const from = scale === lastScale ? firstChange(layout, next) : 0
    layout = next
    lastScale = scale
    if (from === null) return

    // A whole number of device pixels for each tile leaves no gap between tiles.
    const tileHeight = Math.round(TILE_HEIGHT * scale) / scale
    const count = Math.ceil(next.height / tileHeight)
    host.style.height = `${next.height}px`
    const before = host.children.length
    while (host.children.length > count) host.lastChild?.remove()
    while (host.children.length < count) host.append(document.createElement("canvas"))
    for (let n = before; n < count; n++) placeTile(host.children[n] as HTMLCanvasElement, next, n, tileHeight)

    const stale = new Set(pending.filter((n) => n < count))
    for (let n = 0; n < count; n++) if ((n + 1) * tileHeight > from || n >= before) stale.add(n)

    // Draw the visible tiles now and the other tiles one at a time.
    const viewTop = window.scrollY - tileHeight / 2
    const viewBottom = window.scrollY + window.innerHeight + tileHeight / 2
    const visible = (n: number) => (n + 1) * tileHeight > viewTop && n * tileHeight < viewBottom
    const tiles = [...stale].sort((a, b) => a - b)
    tiles.filter(visible).forEach((n) => render(n, tileHeight))
    // Fade in after the browser has the first picture. The fade is in index.css.
    if (first) requestAnimationFrame(() => host.classList.add("shown"))
    pending = tiles.filter((n) => !visible(n))

    window.clearTimeout(timer)
    const drain = () => {
      const n = pending.shift()
      if (n === undefined) return
      render(n, tileHeight)
      timer = window.setTimeout(drain, 0)
    }
    timer = window.setTimeout(drain, 0)
  }

  // ResizeObserver and toggle run before the next paint, so the ending of the
  // drawing never shows in its old place.
  const observer = new ResizeObserver(update)
  observer.observe(document.documentElement)
  const main = document.querySelector("main")
  if (main) observer.observe(main)
  // Toggle does not bubble, so listen in the capture phase.
  document.addEventListener("toggle", update, true)
  window.addEventListener("resize", update)

  // The fonts change the height of the page. Draw once, after they load.
  const start = () => {
    if (started || cancelled) return
    started = true
    update()
  }
  const fontTimer = window.setTimeout(start, FONT_TIMEOUT)
  Promise.all(FONTS.map((font) => document.fonts.load(font))).then(start, start)

  return () => {
    cancelled = true
    window.clearTimeout(timer)
    window.clearTimeout(fontTimer)
    observer.disconnect()
    document.removeEventListener("toggle", update, true)
    window.removeEventListener("resize", update)
    layout = null
    host.classList.remove("shown")
    host.replaceChildren()
  }
}
