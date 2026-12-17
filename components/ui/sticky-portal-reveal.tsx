import { useEffect, useRef, useState, type ReactNode } from "react"

export type PortalPhoto = { src: string; alt: string }

type Props = {
  word: string
  letter?: number
  image: PortalPhoto
  children?: ReactNode
  length?: number
  ground?: string
  ink?: string
  weight?: number
  className?: string
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const smooth = (value: number) => value * value * (3 - 2 * value)

function resolveColour(value: string, within: HTMLElement, fallback: string) {
  const probe = document.createElement("span")
  probe.style.cssText = "position:absolute;width:0;height:0;visibility:hidden"
  probe.style.color = fallback
  probe.style.color = value
  within.appendChild(probe)
  const css = getComputedStyle(probe).color
  probe.remove()

  const sample = document.createElement("canvas")
  sample.width = sample.height = 1
  const context = sample.getContext("2d", { willReadFrequently: true })
  if (!context) return fallback
  context.fillStyle = fallback
  context.fillStyle = css
  context.fillRect(0, 0, 1, 1)
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data
  return `rgb(${red}, ${green}, ${blue})`
}

function findCounter(character: string, family: string, weight: number) {
  const side = 300
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = side * 2
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) return null
  context.font = `${weight} ${side}px ${family}`
  context.fillText(character, side * 0.5, side * 1.4)

  const { data } = context.getImageData(0, 0, canvas.width, canvas.height)
  const isInk = (x: number, y: number) => data[(y * canvas.width + x) * 4 + 3] > 127
  let left = canvas.width
  let top = canvas.height
  let right = 0
  let bottom = 0
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      if (!isInk(x, y)) continue
      left = Math.min(left, x)
      right = Math.max(right, x)
      top = Math.min(top, y)
      bottom = Math.max(bottom, y)
    }
  }
  if (right <= left || bottom <= top) return null

  let startX = Math.round((left + right) / 2)
  const startY = Math.round((top + bottom) / 2)
  while (startX < right && isInk(startX, startY)) startX++
  const visited = new Uint8Array(canvas.width * canvas.height)
  const queue = [startX, startY]
  let counterLeft = startX
  let counterTop = startY
  let counterRight = startX
  let counterBottom = startY
  let open = false

  while (queue.length) {
    const y = queue.pop()!
    const x = queue.pop()!
    if (x <= left || x >= right || y <= top || y >= bottom) {
      open = true
      break
    }
    const index = y * canvas.width + x
    if (visited[index] || isInk(x, y)) continue
    visited[index] = 1
    counterLeft = Math.min(counterLeft, x)
    counterRight = Math.max(counterRight, x)
    counterTop = Math.min(counterTop, y)
    counterBottom = Math.max(counterBottom, y)
    queue.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1)
  }

  if (open) {
    counterLeft = left + (right - left) * 0.3
    counterRight = right - (right - left) * 0.3
    counterTop = top + (bottom - top) * 0.3
    counterBottom = bottom - (bottom - top) * 0.3
  }
  const offset = (value: number, origin: number) => (value - origin) / side
  return {
    left: offset(left, side * 0.5),
    right: offset(right, side * 0.5),
    top: offset(top, side * 1.4),
    bottom: offset(bottom, side * 1.4),
    holeLeft: offset(counterLeft, side * 0.5),
    holeRight: offset(counterRight + 1, side * 0.5),
    holeTop: offset(counterTop, side * 1.4),
    holeBottom: offset(counterBottom + 1, side * 1.4),
  }
}

/** A scroll-driven wordmark that opens into an image and reveals the next section. */
export function StickyPortalReveal({
  word,
  letter,
  image,
  children,
  length = 1.2,
  ground = "#000000",
  ink = "#f5f5f5",
  weight = 700,
  className = "",
}: Props) {
  const hostRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const photoRef = useRef<HTMLImageElement>(null)
  const hintRef = useRef<HTMLParagraphElement>(null)
  const [arrived, setArrived] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const selectedLetter = letter ?? Math.max(0, [...word].findIndex((character) => "oO0".includes(character)))

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!host || !canvas || !context) return

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) {
      setReducedMotion(true)
      setArrived(true)
      return
    }

    let disposed = false
    let progress = 0
    let frame = 0
    let running = false
    let visible = false
    let landed = false
    let previousTime = performance.now()
    let mark: { font: string; size: number; x: number; y: number; cx: number; cy: number; hx: number; hy: number; ax: number; ay: number } | null = null
    let viewport = { width: 0, height: 0, dpr: 1 }
    let drawnKey = ""
    let zoom = 0
    let colours = { ground: "#000000", ink: "#f5f5f5" }
    let risen = false

    const draw = (amount: number) => {
      if (!mark || !viewport.width || !viewport.height) return
      const { width, height, dpr } = viewport
      const key = `${amount.toFixed(5)}|${width}|${height}|${colours.ground}|${colours.ink}|${risen}`
      if (key === drawnKey) return
      drawnKey = key
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.clearRect(0, 0, canvas.width, canvas.height)
      if ((risen || amount >= 1) && photoRef.current) photoRef.current.style.opacity = "1"
      if (amount >= 1) return

      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.globalCompositeOperation = "source-over"
      context.fillStyle = colours.ground
      context.fillRect(0, 0, width, height)

      const full = Math.hypot(width / 2 / (mark.ax * 0.96), height / 2 / (mark.ay * 0.96))
      const scale = full ** (amount * 0.7 + smooth(amount) * 0.3)
      const mix = smooth(clamp(amount * 1.25, 0, 1))
      const translateX = mark.cx + (width / 2 - mark.cx) * mix
      const translateY = mark.cy + (height / 2 - mark.cy) * mix
      context.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * (translateX - mark.cx * scale), dpr * (translateY - mark.cy * scale))
      context.globalCompositeOperation = "destination-out"
      context.beginPath()
      context.ellipse(mark.cx, mark.cy, mark.hx, mark.hy, 0, 0, Math.PI * 2)
      context.fill()
      context.globalCompositeOperation = "source-over"
      context.font = mark.font
      context.letterSpacing = `${-0.04 * mark.size}px`
      context.fillStyle = colours.ink
      context.fillText(word, mark.x, mark.y)
    }

    const measure = () => {
      if (disposed) return
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (!width || !height) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      viewport = { width, height, dpr }

      const family = getComputedStyle(canvas).fontFamily || "Arial, sans-serif"
      context.font = `${weight} 100px ${family}`
      context.letterSpacing = "-4px"
      const initial = context.measureText(word)
      const totalInkWidth = initial.actualBoundingBoxLeft + initial.actualBoundingBoxRight || initial.width
      const fit = Math.min((width * (width < 640 ? 0.9 : 0.86) / totalInkWidth) * 100, height * 0.55)
      context.font = `${weight} ${fit}px ${family}`
      context.letterSpacing = `${-0.04 * fit}px`
      const whole = context.measureText(word)
      const x = width / 2 - (whole.actualBoundingBoxRight - whole.actualBoundingBoxLeft) / 2
      const y = height / 2 + (whole.actualBoundingBoxAscent - whole.actualBoundingBoxDescent) / 2
      const prefix = context.measureText(word.slice(0, selectedLetter)).width
      const glyph = findCounter(word[selectedLetter] ?? "O", family, weight)
      if (!glyph) return
      const ax = ((glyph.holeRight - glyph.holeLeft) / 2) * fit
      const ay = ((glyph.holeBottom - glyph.holeTop) / 2) * fit
      const hx = (ax + ((glyph.right - glyph.left) / 2) * fit) / 2
      const hy = (ay + ((glyph.bottom - glyph.top) / 2) * fit) / 2
      mark = {
        font: `${weight} ${fit}px ${family}`,
        size: fit,
        x,
        y,
        cx: x + prefix + ((glyph.holeLeft + glyph.holeRight) / 2) * fit,
        cy: y + ((glyph.holeTop + glyph.holeBottom) / 2) * fit,
        hx,
        hy,
        ax,
        ay,
      }
      drawnKey = ""
      draw(zoom)
      wake()
    }

    const recolour = () => {
      colours = {
        ground: resolveColour(ground, host, "#000000"),
        ink: resolveColour(ink, host, "#f5f5f5"),
      }
      drawnKey = ""
      draw(zoom)
    }

    const wake = () => {
      if (running || !visible) return
      running = true
      previousTime = performance.now()
      frame = requestAnimationFrame(tick)
    }

    function tick(now: number) {
      const delta = Math.min(0.05, (now - previousTime) / 1000)
      previousTime = now
      const bounds = host!.getBoundingClientRect()
      const target = clamp(-bounds.top / Math.max(1, bounds.height - window.innerHeight), 0, 1)
      progress = Math.abs(target - progress) > 0.5 ? target : progress + (target - progress) * (1 - Math.exp(-delta * 7))
      if (Math.abs(target - progress) < 0.0002) progress = target
      zoom = clamp(progress / 0.86, 0, 1)
      draw(zoom)

      const ease = zoom * 0.6 + smooth(zoom) * 0.4
      if (photoRef.current) photoRef.current.style.transform = `translate3d(0, ${((1 - ease) * window.innerHeight * 0.07).toFixed(1)}px, 0) scale(${(1.3 - 0.3 * ease).toFixed(4)})`
      if (hintRef.current) hintRef.current.style.opacity = (0.75 * (1 - clamp(progress / 0.05, 0, 1))).toFixed(3)

      if (!landed && progress > 0.74) {
        landed = true
        setArrived(true)
      } else if (landed && progress < 0.7) {
        landed = false
        setArrived(false)
      }
      running = visible && progress !== target
      if (running) frame = requestAnimationFrame(tick)
    }

    const settle = () => {
      risen = true
      drawnKey = ""
      draw(zoom)
    }
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(canvas)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      wake()
    })
    intersectionObserver.observe(host)
    canvas.addEventListener("animationend", settle)
    window.addEventListener("scroll", wake, { passive: true })
    document.fonts.ready.then(measure)
    document.fonts.addEventListener("loadingdone", measure)
    recolour()
    measure()

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", wake)
      intersectionObserver.disconnect()
      resizeObserver.disconnect()
      canvas.removeEventListener("animationend", settle)
      document.fonts.removeEventListener("loadingdone", measure)
    }
  }, [ground, ink, selectedLetter, weight, word])

  return (
    <section
      ref={hostRef}
      className={`sticky-portal ${reducedMotion ? "sticky-portal--reduced" : ""} ${className}`.trim()}
      style={{ height: reducedMotion ? "100svh" : `${(length + 1) * 100}svh`, background: ground }}
    >
      <div className="sticky-portal__stage">
        <img ref={photoRef} src={image.src} alt={image.alt} className="sticky-portal__photo" />
        <canvas ref={canvasRef} aria-hidden="true" className="sticky-portal__canvas" />
        <h2 className="sticky-portal__sr-only">{word}</h2>
        <p ref={hintRef} aria-hidden="true" className="sticky-portal__hint" style={{ color: ink }}>Scroll</p>
        <div className="sticky-portal__outro" data-arrived={arrived} aria-hidden={!arrived} inert={!arrived}>
          {children}
        </div>
        <style>{`
          .sticky-portal,.sticky-portal *{box-sizing:border-box}
          .sticky-portal{position:relative;width:100%;color:#f5f5f5;font-family:var(--sans,Arial,sans-serif)}
          .sticky-portal__stage{position:sticky;top:0;width:100%;height:100svh;overflow:hidden}
          .sticky-portal__photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;opacity:0;transform:translate3d(0,7svh,0) scale(1.3);will-change:transform,opacity;transition:opacity .7s ease}
          .sticky-portal__canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;animation:sticky-portal-rise 1.3s cubic-bezier(.22,1,.36,1) .1s backwards}
          .sticky-portal__hint{position:absolute;left:50%;bottom:5vh;margin:0;transform:translateX(-50%);font-size:14px;font-weight:500;pointer-events:none}
          .sticky-portal__outro{position:absolute;inset:0;z-index:2;opacity:0;pointer-events:none;transition:opacity .7s cubic-bezier(.22,1,.36,1)}
          .sticky-portal__outro[data-arrived="true"]{opacity:1}
          .sticky-portal__outro :is(a,button){pointer-events:auto}
          .sticky-portal__sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
          @keyframes sticky-portal-rise{from{transform:translateY(3%)}}
          .sticky-portal--reduced{height:100svh!important}
          .sticky-portal--reduced .sticky-portal__stage{position:relative}
          .sticky-portal--reduced .sticky-portal__photo{opacity:1;transform:none}
          .sticky-portal--reduced .sticky-portal__canvas,.sticky-portal--reduced .sticky-portal__hint{display:none}
          .sticky-portal--reduced .sticky-portal__outro{opacity:1}
          @media(prefers-reduced-motion:reduce){.sticky-portal__canvas{animation:none}.sticky-portal__outro,.sticky-portal__photo{transition:none}}
        `}</style>
      </div>
    </section>
  )
}

export default StickyPortalReveal
