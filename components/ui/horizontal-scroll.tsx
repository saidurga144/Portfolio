import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

type StoryPanel = {
  number: string
  eyebrow: string
  title: string
  image: string
  alt: string
  copy: string
  note: string
  link: { label: string; href: string }
  details?: { label: string; value: string; href?: string }[]
}

const storyPanels: StoryPanel[] = [
  {
    number: "01",
    eyebrow: "THE PERSON",
    title: "PROFILE",
    image: "/assets/profile-workspace.avif",
    alt: "Laptop, notebook, pen, and coffee on a desk",
    copy: "I’m Dungala Sai Kumar, a Computer Science and Engineering student focused on cybersecurity and secure software development.",
    note: "B.Tech · Cybersecurity · 2023–2027",
    link: { label: "Explore my education", href: "#education" },
  },
  {
    number: "02",
    eyebrow: "THE DISCIPLINE",
    title: "SECURITY",
    image: "/assets/security.png",
    alt: "Cybersecurity themed background image",
    copy: "My interests span security operations, threat intelligence, vulnerability assessment, and penetration testing. I look for where systems fail and how to make them more resilient.",
    note: "SOC · VAPT · Threat intelligence",
    link: { label: "Explore my skillset", href: "#skills" },
  },
  {
    number: "03",
    eyebrow: "THE PRACTICE",
    title: "BUILD",
    image: "/assets/build.png",
    alt: "Software development themed background image",
    copy: "My projects span web applications, phishing detection, career guidance, and agricultural decision support. I bring together cybersecurity, AI/ML, and full-stack development to build useful tools.",
    note: "PDSW · LinkArmor · AgriPredict AI",
    link: { label: "See selected projects", href: "#work" },
  },
  {
    number: "04",
    eyebrow: "THE CURIOSITY",
    title: "LEARN",
    image: "/assets/contact-mountain.jpg",
    alt: "Misty mountain landscape representing exploration and continued learning",
    copy: "Through hands-on security engineering, research projects, hackathons, and continuous technical learning, I keep broadening the way I approach software and defense.",
    note: "Kalasalingam Academy of Research and Education",
    link: { label: "View academic background", href: "#education" },
  },
  {
    number: "05",
    eyebrow: "THE PRINCIPLE",
    title: "APPROACH",
    image: "/assets/car.png",
    alt: "A car traveling along a sunlit road, representing an ongoing professional journey",
    copy: "Curious by nature. Careful by design. I value clear explanations, maintainable code, and security built into the way a product works.",
    note: "Thoughtful software. Stronger systems.",
    link: { label: "Get in touch", href: "#contact" },
    details: [
      { label: "EMAIL", value: "saikumard912@gmail.com", href: "mailto:saikumard912@gmail.com" },
      { label: "PHONE", value: "+91 73962 95445", href: "tel:+917396295445" },
      { label: "FOCUS", value: "Cybersecurity · AI/ML" },
    ],
  },
]

const CSS = `
.about-story,.about-story *,.about-story *::before,.about-story *::after{box-sizing:border-box}
.about-story{--about-ink:#f5f5f5;--about-muted:#aaa;--about-line:rgba(245,245,245,.18);position:relative;background:#000;color:var(--about-ink)}
.about-story__intro{position:relative;display:flex;min-height:66svh;flex-direction:column;justify-content:center;overflow:hidden;padding:clamp(100px,14vh,170px) max(6vw,calc((100vw - 1400px)/2)) clamp(64px,9vh,110px);border-bottom:1px solid var(--about-line)}
.about-story__intro::before{position:absolute;inset:0;content:"";background:linear-gradient(to right,rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.05) 1px,transparent 1px);background-size:72px 72px;mask-image:radial-gradient(ellipse 75% 70% at 48% 45%,#000 15%,transparent 100%);pointer-events:none}
.about-story__intro-inner{position:relative;z-index:1;width:min(100%,1240px);margin-inline:auto}
.about-story__eyebrow,.about-story__panel-index,.about-story__panel-note,.about-story__counter{color:#a3a3a3;font:500 10px/1.5 ui-monospace,"SFMono-Regular",Consolas,monospace;letter-spacing:.18em;text-transform:uppercase}
.about-story__eyebrow{display:flex;align-items:center;gap:12px;margin:0 0 clamp(25px,4vh,42px)}
.about-story__eyebrow::before{width:28px;height:1px;background:#a3a3a3;content:""}
.about-story__intro h2{max-width:1100px;margin:0;color:#f5f5f5;font-family:var(--sans,Arial,sans-serif);font-size:clamp(56px,10.4vw,148px);font-weight:500;line-height:.88;letter-spacing:-.075em}
.about-story__intro h2 em{color:#a3a3a3;font-style:normal}
.about-story__intro-bottom{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:clamp(35px,7vh,78px)}
.about-story__intro-bottom p{max-width:390px;margin:0;color:#a3a3a3;font-size:14px;line-height:1.7}
.about-story__scroll-cue{display:inline-flex;align-items:center;gap:11px;color:#d4d4d4;font:500 9px/1.5 ui-monospace,"SFMono-Regular",Consolas,monospace;letter-spacing:.16em;text-transform:uppercase}
.about-story__scroll-cue span{display:grid;width:30px;height:30px;place-items:center;border:1px solid #525252;border-radius:50%;font:16px/1 var(--sans,Arial,sans-serif)}
.about-story__rail{position:relative;width:100%;height:84svh;overflow:hidden;background:#050505}
.about-story__track{display:flex;width:max-content;height:100%;will-change:transform}
.about-story__panel{position:relative;display:flex;width:100vw;height:84svh;flex:0 0 100vw;flex-direction:column;justify-content:flex-end;overflow:hidden;padding:clamp(30px,7vw,100px) max(6vw,calc((100vw - 1400px)/2));border-right:1px solid var(--about-line);isolation:isolate}
.about-story__panel-image{position:absolute;z-index:-2;inset:0;display:block;width:100%;height:100%;object-fit:cover;object-position:center;opacity:.42;filter:saturate(.82);transform:scale(1);transition:transform 1.2s cubic-bezier(.2,.7,.1,1),opacity .5s ease}
.about-story__panel::before{position:absolute;z-index:-1;inset:0;content:"";background:linear-gradient(90deg,rgba(0,0,0,.88),rgba(0,0,0,.48) 58%,rgba(0,0,0,.25)),linear-gradient(0deg,rgba(0,0,0,.88),transparent 70%)}
.about-story__panel::after{position:absolute;z-index:-1;inset:22px;content:"";border:1px solid rgba(255,255,255,.12);pointer-events:none}
.about-story__panel-content{width:min(100%,1180px);margin:0 auto 3vh}
.about-story__panel-index{display:flex;align-items:center;gap:13px;margin-bottom:clamp(25px,6vh,65px);color:#c2c2c2}
.about-story__panel-index span:first-child{color:#fff}
.about-story__panel h3{max-width:100%;margin:0 0 clamp(20px,4vh,38px);color:#fff;font-family:var(--sans,Arial,sans-serif);font-size:clamp(70px,13.4vw,190px);font-weight:650;line-height:.78;letter-spacing:-.085em;text-transform:uppercase}
.about-story__panel-copy{max-width:650px;margin:0;color:#e3e3e3;font-size:clamp(16px,1.45vw,21px);line-height:1.65;letter-spacing:-.015em}
.about-story__details{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:940px;margin-top:26px}
.about-story__detail{display:grid;gap:7px;min-width:0;padding:14px 16px;border:1px solid rgba(255,255,255,.18);border-radius:14px;background:rgba(15,15,15,.64);color:#f5f5f5;text-decoration:none;backdrop-filter:blur(8px);transition:border-color .2s ease,background .2s ease}
.about-story__detail:hover{border-color:rgba(255,255,255,.48);background:rgba(35,35,35,.78)}
.about-story__detail-label{color:#a3a3a3;font:500 9px/1.5 ui-monospace,"SFMono-Regular",Consolas,monospace;letter-spacing:.16em}
.about-story__detail-value{overflow-wrap:anywhere;font-size:12px;line-height:1.45}
.about-story__panel-footer{display:flex;align-items:flex-end;justify-content:space-between;gap:26px;margin-top:clamp(24px,5vh,52px)}
.about-story__panel-note{max-width:48ch;color:#a3a3a3}
.about-story__panel-link{display:inline-flex;flex:none;align-items:center;gap:18px;padding:13px 17px;border:1px solid rgba(255,255,255,.62);border-radius:999px;color:#fff;font-size:12px;text-decoration:none;transition:background .25s ease,color .25s ease,border-color .25s ease}
.about-story__panel-link:hover{border-color:#fff;background:#f5f5f5;color:#000}
.about-story__panel-link span{font-size:16px;line-height:1}
.about-story__progress{position:absolute;z-index:3;top:28px;right:max(6vw,calc((100vw - 1400px)/2));display:flex;align-items:center;gap:16px}
.about-story__counter{min-width:56px;color:#f5f5f5;text-align:right}
.about-story__progress-track{width:clamp(76px,10vw,150px);height:1px;overflow:hidden;background:rgba(255,255,255,.24)}
.about-story__progress-fill{display:block;width:100%;height:100%;background:#f5f5f5;transform:scaleX(.2);transform-origin:left center}
@media(max-width:760px),(prefers-reduced-motion:reduce){.about-story__intro{min-height:66svh;padding:110px 23px 56px}.about-story__intro h2{font-size:clamp(54px,13vw,86px)}.about-story__intro-bottom{align-items:flex-start;flex-direction:column;gap:22px;margin-top:42px}.about-story__rail{height:auto;overflow:visible}.about-story__track{display:grid;width:100%;height:auto;transform:none!important}.about-story__panel{width:100%;height:auto;min-height:72svh;flex:auto;padding:90px 25px 48px;border-bottom:1px solid var(--about-line);border-right:0}.about-story__panel::after{inset:12px}.about-story__panel-image{opacity:.34}.about-story__panel-content{margin:auto 0 0}.about-story__panel-index{margin-bottom:42px}.about-story__panel h3{font-size:clamp(60px,15vw,105px);line-height:.84}.about-story__panel-copy{font-size:16px}.about-story__panel-footer{align-items:flex-start;flex-direction:column;gap:17px;margin-top:26px}.about-story__details{grid-template-columns:1fr;gap:8px;margin-top:20px}.about-story__progress{display:none}.about-story__panel-image,.about-story__panel-link,.about-story__detail{transition:none!important}}
`

export default function HorizontalScroll() {
  const railRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const counterRef = useRef<HTMLSpanElement | null>(null)
  const progressRef = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    const rail = railRef.current
    const track = trackRef.current
    if (!rail || !track) return

    gsap.registerPlugin(ScrollTrigger)
    const panels = Array.from(track.querySelectorAll<HTMLElement>(".about-story__panel"))
    const media = gsap.matchMedia()

    media.add("(min-width: 761px) and (prefers-reduced-motion: no-preference)", () => {
      const horizontalDistance = () => window.innerWidth * Math.max(0, panels.length - 1)
      gsap.to(track, {
        x: () => -horizontalDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: rail,
          start: "top top",
          end: () => `+=${horizontalDistance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: ({ progress }) => {
            const active = Math.min(panels.length, Math.floor(progress * (panels.length - 1)) + 1)
            if (counterRef.current) counterRef.current.textContent = `${String(active).padStart(2, "0")} / ${String(panels.length).padStart(2, "0")}`
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${Math.max(0.02, progress)})`
              progressRef.current.parentElement?.setAttribute("aria-valuenow", String(Math.round(progress * 100)))
            }
          },
        },
      })
    })

    return () => media.revert()
  }, [])

  return (
    <section className="about-story" id="about" aria-labelledby="about-title">
      <style>{CSS}</style>
      <header className="about-story__intro">
        <div className="about-story__intro-inner">
          <p className="about-story__eyebrow">02 / Profile</p>
          <h2 id="about-title">A little more<br />about <em>the work.</em></h2>
          <div className="about-story__intro-bottom">
            <p>Who I am, what I care about, and how I approach building secure, useful software.</p>
            <span className="about-story__scroll-cue">Scroll to explore <span aria-hidden="true">↓</span></span>
          </div>
        </div>
      </header>
      <div className="about-story__rail" ref={railRef}>
        <div className="about-story__progress">
          <span className="about-story__counter" ref={counterRef} aria-live="polite">01 / 05</span>
          <span className="about-story__progress-track" role="progressbar" aria-label="About story progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
            <span className="about-story__progress-fill" ref={progressRef} />
          </span>
        </div>
        <div className="about-story__track" ref={trackRef}>
          {storyPanels.map((panel) => (
            <article className="about-story__panel" key={panel.number} aria-label={`${panel.number} ${panel.eyebrow}`}>
              <img className="about-story__panel-image" src={panel.image} alt={panel.alt} loading="lazy" decoding="async" />
              <div className="about-story__panel-content">
                <p className="about-story__panel-index"><span>{panel.number}</span> / {panel.eyebrow}</p>
                <h3>{panel.title}</h3>
                <p className="about-story__panel-copy">{panel.copy}</p>
                {panel.details && (
                  <div className="about-story__details">
                    {panel.details.map((detail) => detail.href ? (
                      <a className="about-story__detail" href={detail.href} key={detail.label}>
                        <span className="about-story__detail-label">{detail.label}</span>
                        <span className="about-story__detail-value">{detail.value}</span>
                      </a>
                    ) : (
                      <div className="about-story__detail" key={detail.label}>
                        <span className="about-story__detail-label">{detail.label}</span>
                        <span className="about-story__detail-value">{detail.value}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="about-story__panel-footer">
                  <span className="about-story__panel-note">{panel.note}</span>
                  <a className="about-story__panel-link" href={panel.link.href}>{panel.link.label}<span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

