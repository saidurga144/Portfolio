import { createRoot } from "react-dom/client"
import { lazy, Suspense, useEffect, useRef, useState } from "react"
import TiltStackScroll, { type TiltStackCard } from "@/components/ui/tilt-stack-scroll"
import ExperienceScroll, { type ExperienceItem } from "@/components/ui/experience-scroll"
import DoodleCrewFooter from "@/components/ui/doodle-crew-footer"
import MascotPortfolioHero from "@/components/ui/mascot-portfolio-hero"
import HorizontalScroll from "@/components/ui/horizontal-scroll"
import LetsWorkTogether from "@/components/ui/lets-work-section"
import EdgeBlurMarqueeHero, { type EdgeBlurMarqueeImage } from "@/components/ui/edge-blur-marquee-hero"
import EducationPortalSection from "@/components/ui/education-portal-section"
import "./index.css"

const LivingFurFooter = lazy(() => import("@/components/ui/living-fur-footer"))

function DeferredFurBackground() {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const [nearViewport, setNearViewport] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    if (!("IntersectionObserver" in window)) {
      setNearViewport(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setNearViewport(true)
      observer.disconnect()
    }, { rootMargin: "360px 0px" })
    observer.observe(host)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={hostRef} className="portfolio-footer-composite__fur" aria-hidden="true">
      {nearViewport && (
        <Suspense fallback={null}>
          <LivingFurFooter
            className="portfolio-footer-composite__fur-scene"
            websiteUrl="#top"
            websiteLabel="Sai Kumar"
            templatesUrl="#work"
            instagramUrl="mailto:saikumard912@gmail.com"
            profileUrl="#about"
            copyright={`© ${new Date().getFullYear()} Sai Kumar Dungala · India`}
            year={String(new Date().getFullYear())}
            sound={false}
          />
        </Suspense>
      )}
    </div>
  )
}

const heroRoot = document.getElementById("portfolio-hero")
if (!heroRoot) throw new Error("Portfolio hero mount point is missing")

createRoot(heroRoot).render(
  <MascotPortfolioHero
    index="01"
    discipline="CYBERSECURITY"
    tagline="THOUGHTFUL SOFTWARE. STRONGER SYSTEMS."
    collection={["", ""]}
    reel={["SAI KUMAR DUNGALA", "CYBERSECURITY · INDIA"]}
    year="SAI"
    initials="KUMAR"
    badge="CS"
    line2="BUILD"
    line3="WITH CARE"
    word="DEFEND"
    verticalTag="BY"
    bracketed="DESIGN"
    seekingLabel="EXPLORE"
    seeking="PROJECTS"
    href="#work"
    services={["Cybersecurity", "AI / ML", "Software Development", "Full-Stack Engineering"]}
    accent="#00c896"
    paper="#000000"
    ink="#f5f5f5"
    skin="#e7b99b"
    beanie="#171717"
    shirt="#101010"
    tag="#00c896"
    height="100svh"
    minHeight="640px"
  />,
)

const aboutRoot = document.getElementById("about-showcase")
if (!aboutRoot) throw new Error("About showcase mount point is missing")

createRoot(aboutRoot).render(<HorizontalScroll />)

const focusMarqueeRoot = document.getElementById("focus-marquee")
if (!focusMarqueeRoot) throw new Error("Professional focus marquee mount point is missing")

const focusRows: EdgeBlurMarqueeImage[][] = [
  [
    { src: "/assets/pdsw-feature.jpg", alt: "PDSW public distribution system project" },
    { src: "/assets/car.png", alt: "Car driving along a sunlit road" },
    { src: "/assets/laptop.png", alt: "Laptop on a desk" },
    { src: "/assets/contact-mountain.jpg", alt: "Misty mountain landscape" },
    { src: "/assets/cyart-banner.png", alt: "CyArt cybersecurity internship" },
  ],
  [
    { src: "/assets/cyart-banner.png", alt: "CyArt cybersecurity internship" },
    { src: "/assets/contact-mountain.jpg", alt: "Misty mountain landscape" },
    { src: "/assets/laptop.png", alt: "Laptop on a desk" },
    { src: "/assets/pdsw-feature.jpg", alt: "PDSW public distribution system project" },
    { src: "/assets/car.png", alt: "Car driving along a sunlit road" },
  ],
  [
    { src: "/assets/car.png", alt: "Car driving along a sunlit road" },
    { src: "/assets/laptop.png", alt: "Laptop on a desk" },
    { src: "/assets/contact-mountain.jpg", alt: "Misty mountain landscape" },
    { src: "/assets/pdsw-feature.jpg", alt: "PDSW public distribution system project" },
    { src: "/assets/cyart-banner.png", alt: "CyArt cybersecurity internship" },
  ],
]

createRoot(focusMarqueeRoot).render(
  <EdgeBlurMarqueeHero
    rowImages={focusRows}
    rows={3}
    directions={["ltr", "rtl", "ltr"]}
    speed={24}
    draggable
    hoverPause={false}
    cardWidth={320}
    cardHeight={220}
    phoneCardWidth={174}
    phoneCardHeight={124}
    cardGap={26}
    rowGap={24}
    radius={18}
    sharp={68}
    curve={38}
    depth={30}
    blur={12}
    stretch={72}
    smear={15}
    rainbow={0}
    wobble={0}
    sideFade={2}
    edgeFade={3}
    backdrop
    backdropWidth={62}
    backdropHeight={68}
    backdropSoftness={18}
    backdropOpacity={76}
    backdropBlur={9}
    headline="Security is not a final checkbox. It belongs in the way we build."
    headlineAs="h2"
    subheadline=""
    buttonText=""
    contentWidth={1700}
    phoneTextScale={82}
    background="#000000"
    headlineColor="#f5f5f5"
    className="focus-marquee__canvas"
    style={{ height: "100%" }}
  >
    <div className="focus-marquee__copy">
      <p className="focus-marquee__eyebrow">A PRACTICE IN PROGRESS</p>
      <h2>
        Security is not a final checkbox.
        <br />
        <em>It belongs in the way we build.</em>
      </h2>
      <span className="focus-marquee__mark" aria-hidden="true">✳</span>
    </div>
  </EdgeBlurMarqueeHero>,
)

const contactHeroRoot = document.getElementById("lets-work-together")
if (!contactHeroRoot) throw new Error("Let’s connect hero mount point is missing")

createRoot(contactHeroRoot).render(<LetsWorkTogether />)

const projects: TiltStackCard[] = [
  {
    title: "PDSW",
    kicker: "AI · Blockchain · Public Distribution System",
    description:
      "An AI-driven, privacy-preserving public distribution platform built to strengthen transparency and protect records. It combines role-based access, SHA-256 integrity checks, and anomaly detection to help identify suspicious transactions.",
    previewImage: "/assets/pdsw-feature.jpg",
    alt: "Food-grain distribution at a public distribution center, illustrating the PDSW project",
    status: "Live site blocks iframe preview · open the project to visit",
    tags: ["React", "FastAPI", "PostgreSQL", "Isolation Forest", "Blockchain", "IPFS", "SHA-256"],
    cta: "View Live Project",
    href: "https://pdsw.netlify.app",
    accent: "#ffffff",
  },
  {
    title: "AgriPredict AI",
    kicker: "Artificial Intelligence · Machine Learning · Agriculture",
    description:
      "An AI-powered agricultural decision-support platform for crop-yield prediction, soil analysis, and environmental data that helps farmers make informed decisions.",
    previewUrl: "https://agripredictf.vercel.app",
    alt: "Live AgriPredict AI landing page",
    tags: ["React", "JavaScript", "Python", "Random Forest", "XGBoost", "Machine Learning"],
    cta: "View Live Project",
    href: "https://agripredictf.vercel.app",
    accent: "#ffffff",
  },
  {
    title: "LinkArmor",
    kicker: "Cybersecurity · Threat Intelligence · Phishing Detection",
    description:
      "A cybersecurity platform designed to identify phishing attempts and potentially malicious digital resources through threat scanning and security analysis, including VirusTotal API integration.",
    previewUrl: "https://link-armor.vercel.app",
    alt: "Live LinkArmor phishing detection landing page",
    tags: ["TypeScript", "CSS", "VirusTotal API", "Cybersecurity", "Phishing Detection", "Threat Analysis"],
    cta: "View Live Project",
    href: "https://link-armor.vercel.app",
    accent: "#ffffff",
  },
  {
    title: "Insprizy",
    kicker: "Purpose unverified · Deployment unavailable",
    description:
      "The supplied deployment returned 404_DEPLOYMENT_NOT_FOUND during review, so its purpose and features could not be verified.",
    status: "Live preview unavailable · 404_DEPLOYMENT_NOT_FOUND",
    tags: [],
    cta: "View Live Project",
    href: "https://insprizy.vercel.app",
    accent: "#ffffff",
  },
  {
    title: "RagWise (StudyWise AI)",
    kicker: "Generative AI · RAG · Document Intelligence",
    description:
      "An AI document assistant that lets students ask questions about learning materials using retrieval-augmented generation, semantic search, and context-aware responses.",
    previewUrl: "https://ragwise.netlify.app",
    alt: "Live RagWise document assistant landing page",
    tags: ["React", "TypeScript", "Python", "FastAPI", "LangChain", "Qdrant", "Groq API", "RAG"],
    cta: "View Live Project",
    href: "https://ragwise.netlify.app",
    accent: "#ffffff",
  },
]

const showcase = document.getElementById("project-showcase")
if (!showcase) throw new Error("Projects showcase mount point is missing")

createRoot(showcase).render(
  <TiltStackScroll
    eyebrow="06 / Selected work"
    heading="Ideas made tangible."
    height="100svh"
    snap
    cards={projects}
  />,
)

const experienceRoot = document.getElementById("experience-scroll")
if (!experienceRoot) throw new Error("Experience showcase mount point is missing")

const experiences: ExperienceItem[] = [
  {
    organization: "CyArt Tech LLP",
    title: "Intern in SOC Engineer",
    logo: "/assets/cyart-banner.png",
    period: "June 2026 – October 2026",
    location: "Remote",
    points: [
      "Supported API-driven service integrations and TypeScript SDK connector implementations.",
      "Assisted with integration testing to validate communication and data exchange between connected services.",
      "Troubleshot authentication failures, request timeouts, API schema mismatches, and malformed responses.",
      "Documented integration issues, testing observations, and technical implementation findings.",
      "Collaborated on improving integration reliability through systematic testing and debugging.",
    ],
  },
  {
    organization: "Next Cloudwave Solutions Pvt. Ltd.",
    title: "Cybersecurity Intern",
    logo: "/assets/next-cloudwave-logo.png",
  },
]

createRoot(experienceRoot).render(<ExperienceScroll items={experiences} />)

const educationRoot = document.getElementById("education-portal")
if (!educationRoot) throw new Error("Education portal mount point is missing")

createRoot(educationRoot).render(<EducationPortalSection />)

const footerRoot = document.getElementById("closing-footer")
if (!footerRoot) throw new Error("Closing footer mount point is missing")

createRoot(footerRoot).render(
  <div className="portfolio-footer-composite">
    <DeferredFurBackground />
    <DoodleCrewFooter
      className="portfolio-footer-composite__doodles"
      wordmark="SAI KUMAR"
      brand="Sai Kumar"
      blurb="Cybersecurity · Software development"
      tagline="Thoughtful software. Stronger systems."
      columns={[]}
      actions={[
        { label: "View projects", href: "#work", icon: "sparkle", variant: "outline" },
        { label: "Get in touch", href: "#contact", icon: "bolt", variant: "solid" },
      ]}
      copyright={`© ${new Date().getFullYear()} Sai Kumar Dungala · India`}
      legal={[]}
      socials={[]}
      preset="night"
      palette={{ background: "rgba(0,0,0,.58)", ink: "#f5f1ea", accent: "#ff7a1a" }}
      height="min(92svh, 860px)"
    />
  </div>,
)
