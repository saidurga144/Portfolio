import { useEffect, useRef } from "react"

export type ExperienceItem = {
  organization: string
  title: string
  logo?: string
  period?: string
  location?: string
  points?: string[]
}

type ExperienceScrollProps = {
  items: ExperienceItem[]
}

const pad2 = (value: number) => String(value).padStart(2, "0")

const CSS = `
.career-scroll{--career-ink:#fff;--career-muted:#aaa69e;--career-line:rgba(244,242,237,.22);color:var(--career-ink)}
.career-scroll *,.career-scroll *::before,.career-scroll *::after{box-sizing:border-box}
.career-scroll__list{list-style:none;margin:0;padding:0}
.career-scroll__item{display:grid;grid-template-columns:minmax(220px,.72fr) minmax(0,1.28fr);gap:clamp(24px,5.5vw,76px);align-items:start;padding:clamp(24px,3.4vw,48px) 0;border-bottom:1px solid var(--career-line)}
.career-scroll__visual{position:relative;display:flex;min-height:220px;flex-direction:column;justify-content:space-between;overflow:hidden;padding:22px;border:1px solid rgba(244,242,237,.2);border-radius:22px;background:radial-gradient(ellipse at 75% 20%,#292929 0,#141414 48%,#0d0d0d 100%);transform-origin:100% 0;transition:transform .9s cubic-bezier(.2,.7,.1,1),opacity .7s ease;will-change:transform}
.career-scroll__visual::before{position:absolute;inset:0;content:"";background:repeating-linear-gradient(128deg,transparent 0 38px,rgba(255,255,255,.035) 39px 40px);pointer-events:none}
.career-scroll__index,.career-scroll__mark,.career-scroll__org,.career-scroll__visual-note{position:relative;z-index:1}
.career-scroll__logo{position:relative;z-index:1;display:block;align-self:center;width:100%;max-width:420px;height:100px;object-fit:contain}
.career-scroll__index,.career-scroll__visual-note{color:#92908c;font:500 9px/1.5 ui-monospace,"SF Mono",Consolas,monospace;letter-spacing:.16em;text-transform:uppercase}
.career-scroll__mark{font:400 clamp(55px,8vw,100px)/.8 Georgia,"Times New Roman",serif;letter-spacing:-.06em}
.career-scroll__org{max-width:24ch;color:#d2d0cc;font-size:12px;line-height:1.5}
.career-scroll__copy{min-width:0;padding-top:5px;transition:opacity .7s ease,transform .8s cubic-bezier(.2,.7,.1,1);transition-delay:.12s}
.career-scroll__period{display:flex;flex-wrap:wrap;gap:8px 14px;margin:0 0 18px;color:#aaa69e;font:500 9px/1.5 ui-monospace,"SF Mono",Consolas,monospace;letter-spacing:.12em;text-transform:uppercase}
.career-scroll__role{margin:0;color:#fff;font:400 clamp(31px,4vw,54px)/.98 Georgia,"Times New Roman",serif;letter-spacing:-.035em}
.career-scroll__company{margin:10px 0 0;color:#d4d1cb;font-size:13px;line-height:1.6}
.career-scroll__points{display:grid;gap:9px;margin:22px 0 0;padding:0;list-style:none}
.career-scroll__points li{position:relative;padding-left:17px;color:#c0bcb5;font-size:12px;line-height:1.75}
.career-scroll__points li::before{position:absolute;top:.7em;left:0;width:5px;height:5px;border-radius:50%;background:#aaa69e;content:""}
.career-scroll[data-ready] .career-scroll__item:not(.is-in) .career-scroll__visual{opacity:.45;transform:scale(.88) rotateX(3deg)}
.career-scroll[data-ready] .career-scroll__item:not(.is-in) .career-scroll__copy{opacity:.38;transform:translateY(12px)}
.career-scroll__item.is-in .career-scroll__visual{opacity:1;transform:scale(1) rotateX(0)}
.career-scroll__item.is-in .career-scroll__copy{opacity:1;transform:translateY(0)}
@media(max-width:760px){.career-scroll__item{grid-template-columns:1fr;gap:20px}.career-scroll__visual{min-height:150px;max-height:180px}.career-scroll__mark{font-size:62px}.career-scroll__role{font-size:clamp(30px,8vw,42px)}.career-scroll__points{gap:7px;margin-top:17px}}
@media(prefers-reduced-motion:reduce){.career-scroll__visual,.career-scroll__copy{transition:none!important;transform:none!important;opacity:1!important}}
`

export default function ExperienceScroll({ items }: ExperienceScrollProps) {
  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-career-row]"))
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (motion.matches || !("IntersectionObserver" in window)) {
      rows.forEach((row) => row.classList.add("is-in"))
      return
    }

    root.dataset.ready = "true"
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add("is-in")
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    )
    rows.forEach((row) => observer.observe(row))
    return () => observer.disconnect()
  }, [items.length])

  return (
    <div className="career-scroll" ref={rootRef}>
      <style>{CSS}</style>
      <ol className="career-scroll__list">
        {items.map((item, index) => {
          const initials = item.organization
            .split(/\s+/)
            .filter((part) => /^[A-Z]/.test(part))
            .slice(0, 2)
            .map((part) => part[0])
            .join("")

          return (
            <li className="career-scroll__item" data-career-row key={item.organization}>
              <div className="career-scroll__visual" aria-hidden="true">
                <span className="career-scroll__index">Experience / {pad2(index + 1)}</span>
                {item.logo ? (
                  <img className="career-scroll__logo" src={item.logo} alt="" loading="lazy" />
                ) : (
                  <strong className="career-scroll__mark">{initials || pad2(index + 1)}</strong>
                )}
                <span className="career-scroll__org">{item.organization}</span>
                <span className="career-scroll__visual-note">Career record</span>
              </div>
              <div className="career-scroll__copy">
                {(item.period || item.location) && (
                  <p className="career-scroll__period">
                    {item.period && <span>{item.period}</span>}
                    {item.location && <span>{item.location}</span>}
                  </p>
                )}
                <h3 className="career-scroll__role">{item.title}</h3>
                <p className="career-scroll__company">{item.organization}</p>
                {item.points && item.points.length > 0 && (
                  <ul className="career-scroll__points">
                    {item.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
