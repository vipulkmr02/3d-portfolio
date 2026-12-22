import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import TitleHeader from "../components/TitleHeader";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    name: "Logalyser",
    type: "Backend · Observability",
    description:
      "A log analysis platform built around FastAPI, PostgreSQL, SQLAlchemy, Alembic, and Redis. The project explores ingestion, structured data, and the foundations of an operational debugging tool.",
    stack: "Python · FastAPI · PostgreSQL · Redis · Docker",
    href: "https://github.com/vipulkmr02/logalyser-backend-cl",
  },
  {
    number: "02",
    name: "imp.pass",
    type: "Security · Full stack",
    description:
      "A password manager experiment focused on secure-by-design application development, authenticated sessions, and client-side cryptography.",
    stack: "TypeScript · Express · Firestore · Web Crypto",
    href: "https://github.com/vipulkmr02/imp.pass-js",
  },
  {
    number: "03",
    name: "Document Q&A / RAG",
    type: "Applied AI",
    description:
      "A retrieval-augmented generation project that indexes documents and uses vector search to ground question answering in source material.",
    stack: "Python · ChromaDB · Groq · Llama",
    href: "https://github.com/vipulkmr02/RAG",
  },
];

const ShowcaseSection = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      ".project-card",
      { y: 44, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.18,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      }
    );
  }, []);

  return (
    <section id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <TitleHeader
          title="Things I’ve built"
          sub="⌘ SELECTED PROJECTS"
        />
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-16">
          {projects.map((project) => (
            <article
              key={project.number}
              className="project-card card-border rounded-2xl p-7 md:p-8 flex flex-col min-h-[360px]"
            >
              <div className="flex items-center justify-between text-blue-50 text-sm font-mono">
                <span>{project.number} / 03</span>
                <span>{project.type}</span>
              </div>
              <div className="mt-12">
                <h2 className="text-2xl md:text-3xl font-semibold">{project.name}</h2>
                <p className="text-white-50 leading-relaxed mt-5">{project.description}</p>
              </div>
              <div className="mt-auto pt-8">
                <p className="text-blue-50 text-sm font-mono">{project.stack}</p>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex mt-6 text-white underline underline-offset-4 hover:text-blue-50"
                >
                  View source ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
