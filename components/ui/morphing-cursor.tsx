import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react"

type Point = { x: number; y: number }

type MagneticTextProps = {
  text: string
  hoverText?: string
  className?: string
  ariaHidden?: boolean
}

const CSS = `
.magnetic-text{position:relative;display:inline-flex;align-items:center;justify-content:center;isolation:isolate;overflow:visible;cursor:none;user-select:none;-webkit-tap-highlight-color:transparent}
.magnetic-text__base{position:relative;z-index:0;display:block;color:inherit;font:inherit;letter-spacing:inherit;line-height:inherit;text-transform:inherit;white-space:nowrap}
.magnetic-text__bubble{position:absolute;z-index:1;top:0;left:0;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:var(--magnetic-bubble-bg,#f5f5f5);color:var(--magnetic-bubble-ink,#000);pointer-events:none;will-change:transform,width,height}
.magnetic-text__bubble-label{display:block;padding:0 10px;color:inherit;font:600 clamp(12px,1.2vw,18px)/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.08em;text-align:center;text-transform:uppercase;white-space:nowrap}
@media(hover:none){.magnetic-text{cursor:inherit}.magnetic-text__bubble{display:none}}
@media(prefers-reduced-motion:reduce){.magnetic-text__bubble{transition:none!important}}
`

/** A small, cursor-following word reveal for the hero headline. */
export function MagneticText({ text, hoverText = "EXPLORE", className = "", ariaHidden = false }: MagneticTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const bubbleRef = useRef<HTMLSpanElement>(null)
  const target = useRef<Point>({ x: 0, y: 0 })
  const current = useRef<Point>({ x: 0, y: 0 })
  const frame = useRef<number | null>(null)
  const activeRef = useRef(false)
  const [active, setActive] = useState(false)

  const animateRef = useRef<() => void>(() => undefined)

  useEffect(() => {
    if (document.querySelector("style[data-magnetic-text]") || !containerRef.current) return
    const style = document.createElement("style")
    style.dataset.magneticText = "true"
    style.textContent = CSS
    document.head.appendChild(style)
    return () => style.remove()
  }, [])

  useEffect(() => {
    const animate = () => {
      const bubble = bubbleRef.current
      if (!bubble) {
        frame.current = null
        return
      }
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const ease = reduced ? 1 : 0.18
      current.current.x += (target.current.x - current.current.x) * ease
      current.current.y += (target.current.y - current.current.y) * ease
      bubble.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`

      const distance = Math.hypot(target.current.x - current.current.x, target.current.y - current.current.y)
      if (activeRef.current && distance > 0.2 && !reduced) frame.current = requestAnimationFrame(animate)
      else frame.current = null
    }
    animateRef.current = () => {
      if (frame.current === null) frame.current = requestAnimationFrame(animate)
    }
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
      frame.current = null
    }
  }, [])

  const setPoint = useCallback((event: PointerEvent<HTMLSpanElement>, snap = false) => {
    const container = containerRef.current
    if (!container || event.pointerType === "touch") return
    const bounds = container.getBoundingClientRect()
    target.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    if (snap) current.current = { ...target.current }
    animateRef.current()
  }, [])

  return (
    <span
      ref={containerRef}
      className={`magnetic-text ${className}`.trim()}
      onPointerEnter={(event) => {
        activeRef.current = event.pointerType !== "touch"
        setPoint(event, true)
        setActive(activeRef.current)
      }}
      onPointerMove={(event) => setPoint(event)}
      onPointerLeave={() => {
        activeRef.current = false
        setActive(false)
      }}
      aria-hidden={ariaHidden || undefined}
    >
      <span className="magnetic-text__base">{text}</span>
      <span
        ref={bubbleRef}
        className="magnetic-text__bubble"
        data-active={active ? "true" : "false"}
        style={{ width: active ? 150 : 0, height: active ? 150 : 0, transition: "width .45s cubic-bezier(.22,1,.36,1), height .45s cubic-bezier(.22,1,.36,1)" }}
        aria-hidden="true"
      >
        <span className="magnetic-text__bubble-label">{hoverText}</span>
      </span>
    </span>
  )
}

export default MagneticText
