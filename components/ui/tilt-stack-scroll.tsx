"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export type TiltStackCard = {
  title: string
  /** Project category above the title. */
  kicker?: string
  description: string
  /** Actual deployed project page, shown as a live preview. */
  previewUrl?: string
  /** Local project image used when the deployed page refuses iframe embedding. */
  previewImage?: string
  alt?: string
  /** Status text shown when a live preview cannot be verified or loaded. */
  status?: string
  /** Short chips under the copy. */
  tags?: string[]
  /** Optional supporting label on the right. */
  price?: string
  priceNote?: string
  cta?: string
  href?: string
  /** Monochrome tint; project entries use white. */
  accent?: string
}

export type TiltStackScrollProps = {
  cards: TiltStackCard[]
  eyebrow?: string
  heading?: string
  /** Height of the sticky stage; the section scrolls one stage per card. */
  height?: string
  /** Settle on the nearest card when scrolling stops. */
  snap?: boolean
  className?: string
}

// #region pose
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

export type Pose = { y: number; scale: number; rx: number; rz: number; shade: number; opacity: number }

/** Where card i sits when the scroll is at p (0 = first card, n-1 = last).
 *  A card slides up tilted and turned, lands flat, then tips back and shrinks
 *  as later cards land on it. y is a percentage of the card's own height. */
export function pose(p: number, i: number, reduced: boolean): Pose {
  const enter = i === 0 ? 1 : clamp(p - (i - 1), 0, 1)
  const depth = clamp(p - i, 0, 3)
  if (reduced)
    return { y: 0, scale: 1, rx: 0, rz: 0, shade: Math.min(depth, 1) * 0.5, opacity: enter >= 1 ? 1 : enter }
  const e = easeOut(enter)
  return {
    y: (1 - e) * 130 - depth * 3.2,
    scale: (1 - depth * 0.07) * (0.9 + 0.1 * e),
    rx: (1 - e) * 22 - depth * 9,
    rz: (1 - e) * (i % 2 ? 5 : -5) + 0,
    shade: Math.min(depth, 2) * 0.34,
    opacity: depth > 2.6 ? clamp((3 - depth) / 0.4, 0, 1) : 1,
  }
}

export const toTransform = (q: Pose) =>
  "translate3d(0," + q.y.toFixed(3) + "%,0) perspective(1400px) rotateX(" + q.rx.toFixed(3) + "deg) rotateZ(" + q.rz.toFixed(3) + "deg) scale(" + q.scale.toFixed(4) + ")"

export const pad2 = (n: number) => (n < 10 ? "0" : "") + n
// #endregion

const SERIF = '"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif'
const MONO = 'ui-monospace,"SF Mono","Cascadia Mono",Menlo,Consolas,monospace'

const CSS =
  ".tss-track{position:relative;width:100%}" +
  ".tss-stage{position:sticky;top:0;display:flex;flex-direction:column;overflow:hidden;background:#000;color:#fff;box-sizing:border-box;padding:clamp(82px,10vh,104px) 16px clamp(20px,4vh,40px)}" +
  ".tss-head{position:relative;z-index:5;width:100%;max-width:1440px;margin:0 auto 22px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px}" +
  ".tss-eyebrow{font:500 11px/1 " + MONO + ";letter-spacing:.2em;text-transform:uppercase;color:#888;margin:0 0 12px}" +
  ".tss-h{font:400 clamp(30px,5.2vw,58px)/.98 " + SERIF + ";letter-spacing:-.02em;margin:0;max-width:16ch}" +
  ".tss-h span{display:inline-block}" +
  ".tss-count{flex:none;font:500 12px/1 " + MONO + ";letter-spacing:.12em;color:#888;display:flex;align-items:center;gap:12px}" +
  ".tss-count b{font-weight:500;color:#fff;font-size:22px;letter-spacing:0}" +
  ".tss-rail{width:90px;height:2px;border-radius:2px;background:#262626;overflow:hidden}" +
  ".tss-rail i{display:block;height:100%;width:100%;background:#fff;transform-origin:0 50%;transform:scaleX(0)}" +
  ".tss-deck{position:relative;flex:1;width:100%;max-width:1440px;margin:clamp(24px,6vh,60px) auto 0;min-height:0}" +
  ".tss-card{position:absolute;inset:0;border-radius:30px;overflow:hidden;transform-origin:50% 0;will-change:transform;backface-visibility:hidden;background:#0a0a0a;color:#fff;box-shadow:0 1px 0 rgba(255,255,255,.12) inset,0 0 0 1px rgba(0,0,0,.08),0 50px 90px -40px rgba(0,0,0,.65),0 18px 40px -20px rgba(0,0,0,.52)}" +
  ".tss-preview{position:absolute;inset:0;width:100%;height:100%;border:0;background:#0a0a0a;filter:contrast(1.03);pointer-events:none}" +
  ".tss-preview-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 48%;background:#0a0a0a}" +
  ".tss-preview-note{position:absolute;top:clamp(68px,11vh,112px);right:clamp(22px,3.4vw,44px);z-index:3;max-width:calc(100% - 44px);padding:8px 11px;border:1px solid rgba(255,255,255,.24);border-radius:999px;background:rgba(0,0,0,.72);color:rgba(255,255,255,.82);font:500 9px/1.4 " + MONO + ";letter-spacing:.1em;text-transform:uppercase;pointer-events:none}" +
  ".tss-fallback{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:32px;background:radial-gradient(ellipse at 50% 50%,#1a1a1a 0%,#0a0a0a 68%);color:#a3a3a3;text-align:center;font:500 12px/1.6 " + MONO + ";letter-spacing:.08em;text-transform:uppercase}" +
  ".tss-card::before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(0,0,0,.68) 0%,rgba(0,0,0,.38) 38%,rgba(0,0,0,0) 70%),linear-gradient(0deg,rgba(0,0,0,.42),rgba(0,0,0,0) 45%)}" +
  ".tss-preview-link{position:absolute;inset:0;z-index:2;border-radius:inherit;outline:0;cursor:pointer}" +
  ".tss-preview-link:focus-visible{outline:2px solid #fff;outline-offset:-6px}" +
  ".tss-shade{position:absolute;inset:0;z-index:4;background:#000;opacity:0;pointer-events:none}" +
  ".tss-body{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(22px,3.4vw,44px);pointer-events:none}" +
  ".tss-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}" +
  ".tss-num{font:400 clamp(56px,9vw,112px)/.8 " + SERIF + ";letter-spacing:-.04em;color:rgba(255,255,255,.92);font-feature-settings:'lnum'}" +
  ".tss-kick{font:500 11px/1 " + MONO + ";letter-spacing:.18em;text-transform:uppercase;padding:9px 12px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);white-space:nowrap}" +
  ".tss-bottom{display:flex;align-items:flex-end;justify-content:space-between;gap:28px}" +
  ".tss-copy{max-width:470px}" +
  ".tss-title{font:400 clamp(32px,4.6vw,60px)/.96 " + SERIF + ";letter-spacing:-.02em;margin:0 0 14px}" +
  ".tss-desc{font:400 clamp(14px,1.3vw,16px)/1.55 ui-sans-serif,system-ui,sans-serif;color:rgba(255,255,255,.76);margin:0 0 18px}" +
  ".tss-tags{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}" +
  ".tss-tags li{display:flex;align-items:center;gap:7px;font:500 12px/1 ui-sans-serif,system-ui,sans-serif;padding:8px 11px;border-radius:999px;background:#1a1a1a;color:#e5e5e5;border:1px solid #303030}" +
  ".tss-tags li::before{content:'';width:6px;height:6px;border-radius:50%;background:#d4d4d4}" +
  ".tss-buy{flex:none;text-align:right}" +
  ".tss-price{font:400 clamp(28px,3.4vw,44px)/1 " + SERIF + ";letter-spacing:-.02em}" +
  ".tss-note{display:block;font:500 11px/1 " + MONO + ";letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.6);margin:8px 0 16px}" +
  ".tss-cta{display:inline-flex;align-items:center;gap:10px;font:600 14px/1 ui-sans-serif,system-ui,sans-serif;color:#000;background:#fff;padding:14px 18px;border-radius:999px;text-decoration:none;border:0;cursor:pointer;pointer-events:auto;" +
  "box-shadow:0 1px 0 rgba(255,255,255,.35) inset,0 10px 24px -12px rgba(0,0,0,.7);transition:transform .35s cubic-bezier(.34,1.56,.64,1),box-shadow .3s}" +
  ".tss-cta:hover{transform:translateY(-2px) scale(1.03)}" +
  ".tss-cta:active{transform:scale(.97)}" +
  ".tss-cta:focus-visible{outline:2px solid #fff;outline-offset:3px}" +
  ".tss-cta svg{transition:transform .35s cubic-bezier(.34,1.56,.64,1)}" +
  ".tss-cta:hover svg{transform:translateX(3px)}" +
  "@media (max-width:640px){.tss-bottom{flex-direction:column;align-items:flex-start;gap:18px}.tss-buy{text-align:left;display:flex;align-items:center;gap:16px;width:100%;justify-content:space-between}.tss-note{margin:6px 0 0}" +
  ".tss-card::before{background:linear-gradient(0deg,rgba(0,0,0,.78) 0%,rgba(0,0,0,.38) 55%,rgba(0,0,0,.06) 100%)}.tss-preview-note{top:68px;left:20px;right:auto;font-size:8px;letter-spacing:.06em}.tss-desc{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.tss-head{flex-direction:column;align-items:flex-start;gap:14px}.tss-kick{max-width:76%;white-space:normal;line-height:1.45}.tss-card{border-radius:24px}}" +
  "@media (prefers-reduced-motion:reduce){.tss-cta,.tss-cta svg{transition:none}}"

export default function TiltStackScroll({
  cards,
  eyebrow = "Routes",
  heading = "Five ways up the mountain",
  height = "100svh",
  snap = true,
  className = "",
}: TiltStackScrollProps) {
  const track = useRef(null as HTMLDivElement | null)
  const els = useRef([] as (HTMLElement | null)[])
  const shades = useRef([] as (HTMLDivElement | null)[])
  const count = useRef(null as HTMLElement | null)
  const rail = useRef(null as HTMLElement | null)
  const headWords = useRef(null as HTMLHeadingElement | null)
  const n = cards.length
  const lengthParts = /^([0-9]*\.?[0-9]+)(svh|vh|px|rem|em)$/.exec(height)
  const trackHeight = lengthParts
    ? String(Number(lengthParts[1]) * Math.max(n, 1)) + lengthParts[2]
    : "calc(" + height + " * " + Math.max(n, 1) + ")"

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reduced = mq.matches
    let last = -1
    let p = 0

    const paint = () => {
      for (let i = 0; i < n; i++) {
        const el = els.current[i]
        if (!el) continue
        const q = pose(p, i, reduced)
        el.style.transform = toTransform(q)
        el.style.opacity = String(q.opacity)
        const sh = shades.current[i]
        if (sh) sh.style.opacity = String(q.shade)
      }
      const idx = Math.round(p)
      if (idx !== last && count.current) {
        last = idx
        count.current.textContent = pad2(idx + 1)
      }
      if (rail.current) rail.current.style.transform = "scaleX(" + (n > 1 ? p / (n - 1) : 1).toFixed(4) + ")"
    }

    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        p = self.progress * Math.max(n - 1, 0)
        paint()
      },
      snap: snap && !reduced && n > 1 ? { snapTo: 1 / (n - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: "power2.inOut" } : undefined,
    })
    paint()

    // Entrance: the heading words rise, the first card lands from a tilt.
    // In a context so a StrictMode remount reverts the from() states instead of freezing them.
    const ctx = gsap.context(() => {
      if (reduced) return
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } })
      const words = headWords.current ? headWords.current.querySelectorAll(".tss-w") : []
      intro.from(words, { yPercent: 110, opacity: 0, rotate: 4, duration: 1.1, stagger: 0.06 }, 0.1)
      if (els.current[0]) intro.from(els.current[0], { yPercent: 18, rotateX: 18, scale: 0.92, opacity: 0, duration: 1.4, clearProps: "rotateX" }, 0.25)
      intro.eventCallback("onComplete", paint)
    })

    const on = () => {
      reduced = mq.matches
      paint()
    }
    mq.addEventListener("change", on)
    return () => {
      mq.removeEventListener("change", on)
      trigger.kill()
      ctx.revert()
      paint()
    }
  }, [n, snap])

  return (
    <div ref={track} className={"tss-track " + className} style={{ height: trackHeight }}>
      <style>{CSS}</style>
      <section className="tss-stage" style={{ height }} aria-roledescription="carousel" aria-label={heading}>
        <header className="tss-head">
          <div>
            <p className="tss-eyebrow">{eyebrow}</p>
            <h2 className="tss-h" ref={headWords}>
              {heading.split(" ").map((w, i) => (
                <span key={i} style={{ overflow: "hidden", paddingBottom: 4 }}>
                  <span className="tss-w">{w}</span>
                  {" "}
                </span>
              ))}
            </h2>
          </div>
          <div className="tss-count" aria-hidden="true">
            <b ref={count}>01</b> / {pad2(n)}
            <span className="tss-rail">
              <i ref={rail} />
            </span>
          </div>
        </header>
        <div className="tss-deck">
          {cards.map((c, i) => (
            <article
              key={c.title + i}
              className="tss-card"
              ref={(el) => {
                els.current[i] = el
              }}
              style={{ zIndex: i + 1, ["--tss-accent" as string]: c.accent ?? "#fff" }}
              aria-roledescription="slide"
              aria-label={pad2(i + 1) + " of " + pad2(n) + ": " + c.title}
            >
              {c.previewUrl ? (
                <iframe
                  className="tss-preview"
                  src={c.previewUrl}
                  title={"Live website preview for " + c.title}
                  loading={i === 0 ? "eager" : "lazy"}
                  referrerPolicy="strict-origin-when-cross-origin"
                  tabIndex={-1}
                />
              ) : c.previewImage ? (
                <>
                  <img
                    className="tss-preview-image"
                    src={c.previewImage}
                    alt={c.alt || "Project preview image for " + c.title}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  {c.status && <div className="tss-preview-note" role="note">{c.status}</div>}
                </>
              ) : (
                <div className="tss-fallback" role="img" aria-label={c.status || "Live preview unavailable"}>
                  {c.status || "Live preview unavailable"}
                </div>
              )}
              {c.href && (
                <a
                  className="tss-preview-link"
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"Open the live " + c.title + " project in a new tab"}
                />
              )}
              <div className="tss-body">
                <div className="tss-top">
                  <span className="tss-num">{pad2(i + 1)}</span>
                  {c.kicker && <span className="tss-kick">{c.kicker}</span>}
                </div>
                <div className="tss-bottom">
                  <div className="tss-copy">
                    <h3 className="tss-title">{c.title}</h3>
                    <p className="tss-desc">{c.description}</p>
                    {c.tags && c.tags.length > 0 && (
                      <ul className="tss-tags">
                        {c.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {(c.price || c.cta) && (
                    <div className="tss-buy">
                      {c.price && (
                        <div>
                          <div className="tss-price">{c.price}</div>
                          {c.priceNote && <span className="tss-note">{c.priceNote}</span>}
                        </div>
                      )}
                      <a className="tss-cta" href={c.href ?? "#"} target={c.href ? "_blank" : undefined} rel={c.href ? "noopener noreferrer" : undefined} onClick={c.href ? undefined : (e) => e.preventDefault()}>
                        {c.cta ?? "View Live Project"}
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    </div>
                  )}
                </div>
              </div>
              <div
                className="tss-shade"
                ref={(el) => {
                  shades.current[i] = el
                }}
              />
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
