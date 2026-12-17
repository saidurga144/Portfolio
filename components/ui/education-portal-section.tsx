import StickyPortalReveal from "./sticky-portal-reveal"

const education = [
  {
    number: "01",
    period: "2023 — 2027",
    title: "Bachelor of Technology",
    degree: "Computer Science & Engineering · Cybersecurity",
    school: "Kalasalingam Academy of Research and Education",
    location: "Krishnankoil, Virudhunagar, Tamil Nadu",
    description: "Specialising in cybersecurity, AI/ML and full-stack development; active in research projects and hackathons.",
    scoreLabel: "CGPA",
    score: "8.74",
  },
  {
    number: "02",
    period: "2021 — 2023",
    title: "Board of Intermediate",
    degree: "MPC · Mathematics, Physics & Chemistry",
    school: "Sasi New Gen JR College",
    location: "Velivennu, West Godavari, Andhra Pradesh",
    description: "Completed intermediate education with distinction and a strong foundation in mathematics and sciences.",
    scoreLabel: "RESULT",
    score: "96.3%",
  },
  {
    number: "03",
    period: "2020 — 2021",
    title: "Board of Secondary Education",
    degree: "SSC · Secondary School Certificate",
    school: "Sasi E.M High School",
    location: "Kanuru, West Godavari, Andhra Pradesh",
    description: "Completed secondary education with outstanding academic performance, demonstrating excellence across all subjects.",
    scoreLabel: "RESULT",
    score: "97.1%",
  },
]

export default function EducationPortalSection() {
  return (
    <div id="education" role="region" aria-label="Education journey">
      <StickyPortalReveal
        word="EDUCATION"
        letter={7}
        image={{ src: "/assets/profile-workspace.avif", alt: "Laptop, notebook, pen, and coffee on a study desk" }}
        length={1.2}
        ground="#000000"
        ink="#f5f5f5"
        weight={700}
      >
        <div className="education-portal__content">
          <header className="education-portal__heading">
            <p className="education-portal__eyebrow">05 / ACADEMIC BACKGROUND</p>
            <h2>Grounded in<br /><em>curiosity.</em></h2>
          </header>
          <div className="education-glass-grid" aria-label="Education details">
            {education.map((item) => (
              <article className="education-glass-card" key={item.number}>
                <div className="education-glass-card__top">
                  <span className="education-glass-card__number">{item.number} / ACADEMIC BACKGROUND</span>
                  <span className="education-glass-card__score"><small>{item.scoreLabel}</small><strong>{item.score}</strong></span>
                </div>
                <p className="education-glass-card__period">{item.period}</p>
                <h3>{item.title}</h3>
                <p className="education-glass-card__degree">{item.degree}</p>
                <p className="education-glass-card__school">{item.school}</p>
                <p className="education-glass-card__location">{item.location}</p>
                <p className="education-glass-card__description">{item.description}</p>
              </article>
            ))}
          </div>
          <style>{`
            .education-portal__content{display:flex;width:100%;height:100%;flex-direction:column;justify-content:space-between;gap:clamp(20px,4vh,38px);overflow-y:auto;padding:clamp(24px,5vw,72px);background:linear-gradient(180deg,rgba(0,0,0,.2),rgba(0,0,0,.52) 45%,rgba(0,0,0,.78));color:#f5f5f5;pointer-events:auto;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.35) transparent}
            .education-portal__heading{flex:none}
            .education-portal__eyebrow{margin:0 0 clamp(14px,2.5vh,26px);color:rgba(255,255,255,.78);font:600 10px/1.5 ui-monospace,"SFMono-Regular",Consolas,monospace;letter-spacing:.18em}
            .education-portal__content h2{margin:0;color:#fff;font-family:var(--serif,Georgia,serif);font-size:clamp(48px,7vw,92px);font-weight:400;line-height:.88;letter-spacing:-.055em}
            .education-portal__content h2 em{color:#e0e0e0;font-weight:400}
            .education-glass-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(10px,1.5vw,20px);align-items:stretch}
            .education-glass-card{position:relative;display:flex;min-width:0;min-height:280px;flex-direction:column;align-items:flex-start;padding:clamp(17px,2vw,27px);border:1px solid rgba(255,255,255,.3);border-radius:20px;background:rgba(13,14,16,.52);box-shadow:0 18px 55px rgba(0,0,0,.22),inset 0 1px rgba(255,255,255,.12);backdrop-filter:blur(18px) saturate(135%);-webkit-backdrop-filter:blur(18px) saturate(135%);color:#fff}
            .education-glass-card__top{display:flex;width:100%;align-items:flex-start;justify-content:space-between;gap:10px}
            .education-glass-card__number{padding-top:5px;color:rgba(255,255,255,.68);font:600 9px/1.4 ui-monospace,"SFMono-Regular",Consolas,monospace;letter-spacing:.13em}
            .education-glass-card__score{display:flex;flex:none;flex-direction:column;gap:3px;padding:8px 10px;border:1px solid rgba(255,255,255,.22);border-radius:12px;background:rgba(255,255,255,.1)}
            .education-glass-card__score small{color:rgba(255,255,255,.68);font-size:8px;letter-spacing:.12em}
            .education-glass-card__score strong{font-size:16px;line-height:1.1}
            .education-glass-card__period{margin:16px 0 8px;color:rgba(255,255,255,.72);font:600 9px/1.4 ui-monospace,"SFMono-Regular",Consolas,monospace;letter-spacing:.1em}
            .education-glass-card h3{margin:0;color:#fff;font-family:var(--serif,Georgia,serif);font-size:clamp(21px,2.05vw,31px);font-weight:400;line-height:1.05;letter-spacing:-.025em}
            .education-glass-card__degree{margin:10px 0 8px;color:rgba(255,255,255,.9);font-size:11px;line-height:1.45}
            .education-glass-card__school{margin:0;color:#fff;font-size:11px;font-weight:700;line-height:1.5}
            .education-glass-card__location{margin:4px 0 0;color:rgba(255,255,255,.68);font-size:10px;line-height:1.45}
            .education-glass-card__description{margin:auto 0 0;padding-top:14px;color:rgba(255,255,255,.76);font-size:10px;line-height:1.55}
            @media(max-width:1000px){.education-portal__content{padding:28px}.education-glass-card{min-height:300px;padding:17px}.education-glass-card h3{font-size:clamp(20px,2.6vw,28px)}}
            @media(max-width:700px){.education-portal__content{justify-content:flex-start;gap:20px;padding:22px}.education-portal__eyebrow{margin-bottom:12px;font-size:9px}.education-portal__content h2{font-size:clamp(46px,11vw,68px)}.education-glass-grid{grid-template-columns:1fr;gap:10px}.education-glass-card{min-height:0;padding:14px 15px;border-radius:16px}.education-glass-card__period{margin:8px 0 5px}.education-glass-card h3{font-size:22px}.education-glass-card__degree{margin:6px 0 4px}.education-glass-card__description{margin-top:7px;padding-top:0}}
            @media(prefers-reduced-motion:reduce){.education-glass-card{backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}}
          `}</style>
        </div>
      </StickyPortalReveal>
    </div>
  )
}
