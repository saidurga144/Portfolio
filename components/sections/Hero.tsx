import Elias from "@/components/ui/elias-author-hero";
import type { EliasProps } from "@/components/ui/elias-author-hero";

const featuredProjects: NonNullable<EliasProps["books"]> = [
  {
    label: "Featured project",
    title: "PDSW",
    coverLines: ["Public", "Distribution", "System"],
    topics: ["Cybersecurity", "AI", "Blockchain"],
    art: "lamp",
    colors: { cover: "#d4ddd0", type: "#171412", spine: "#8fa899" },
    chapter: "Project overview",
    chapterTitle: "PDS Welfare",
    text: "A public distribution platform combining blockchain verification, anomaly detection, role-based access, and secure document handling.",
  },
  {
    label: "Featured project",
    title: "AgriPredict",
    coverLines: ["Agri", "Predict"],
    topics: ["Agriculture", "Machine learning"],
    art: "sunrise",
    colors: { cover: "#f1d5b7", type: "#171412", spine: "#de9f69" },
    chapter: "Project overview",
    chapterTitle: "Crop planning",
    text: "An agricultural application that uses soil and weather inputs to return crop recommendations through a React interface and Python prediction service.",
  },
  {
    label: "Featured project",
    title: "Link-Armor",
    coverLines: ["Link", "Armor"],
    topics: ["Cybersecurity", "Phishing detection"],
    art: "path",
    colors: { cover: "#c8d9d6", type: "#171412", spine: "#82aaa5" },
    chapter: "Project overview",
    chapterTitle: "Safer links",
    text: "A web application for reviewing suspicious URLs and presenting AI-assisted phishing risk analysis in a focused result view.",
  },
  {
    label: "Featured project",
    title: "Insprizy",
    coverLines: ["Career", "Guidance"],
    topics: ["Career planning", "Assessment"],
    art: "days",
    colors: { cover: "#d8d0e6", type: "#171412", spine: "#a99abf" },
    chapter: "Project overview",
    chapterTitle: "Find a direction",
    text: "An interactive career-guidance app that connects assessment responses with relevant career paths and practical next steps.",
  },
  {
    label: "Featured project",
    title: "Clarionet",
    coverLines: ["Clario", "net"],
    topics: ["Security", "Full-stack"],
    art: "lamp",
    colors: { cover: "#d5dce6", type: "#171412", spine: "#9aa9bb" },
    chapter: "Project overview",
    chapterTitle: "Connected security",
    text: "A security-focused application combining a web interface, network communication, and external threat-intelligence integrations.",
  },
];

/** Editorial portfolio hero adapted from the supplied component prompt. */
export function Hero() {
  return (
    <section id="hero" aria-label="Portfolio introduction">
      <Elias
        className="portfolio-author-hero"
        showNavbar={false}
        name={{ first: "Sai Kumar", last: "Dungala" }}
        intro={{
          roles: ["Cybersecurity", "Software development", "Computer science"],
          headline: [
            "I build useful software,",
            "study how to secure it,",
            "and make systems harder to misuse.",
          ],
          description:
            "Computer Science Engineering student at Kalasalingam Academy, focused on application security and full-stack development.",
        }}
        portrait={{
          src: "/saikumar.png",
          alt: "Sai Kumar Dungala",
          width: 474,
          height: 527,
        }}
        books={featuredProjects}
        bookCard={{
          href: "#projects",
          open: "Open project preview",
          close: "Close preview and show the next project",
          folio: "01",
        }}
        letter={{
          eyebrow: "A note on the work",
          greeting: "Dear next build,",
          stamp: "Keep building",
          postmark: "Build",
          seal: "SK",
          sealing: "Note saved",
          messages: [
            "I want to build software that people can rely on.",
            "I will test the edges, not only the happy path.",
            "I will keep learning by turning ideas into useful projects.",
            "I will make security part of the work from the start.",
          ],
          counter: "Note",
        }}
        socialLinks={[
          { label: "LinkedIn", href: "https://linkedin.com/in/sai-kumar-dungala-393538289" },
          { label: "GitHub", href: "https://github.com/saidurga144" },
        ]}
      />
    </section>
  );
}
