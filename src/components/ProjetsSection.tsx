
import { ArrowUpRight, GitBranch } from "lucide-react";
import { useTranslation } from "react-i18next";

type Project = {
  id: number;
  title: string;
  description: {
    fr: string;
    en: string;
  };
  image: string;
  technologies: string[];
  status: "development" | "concept";
};

const GITHUB_URL = "https://github.com/ivodmwamba";

const projects: Project[] = [
  {
    id: 1,
    title: "Transcripto by ITC",
    description: {
      fr: "Une plateforme de communication inclusive conçue pour convertir la parole en texte et faciliter l'accès à l'information.",
      en: "An inclusive communication platform designed to convert speech into text and improve access to information.",
    },
    image: "/images/transcripto.png",
    technologies: ["React", "Python", "Whisper"],
    status: "development",
  },
  {
    id: 2,
    title: "CommuSign",
    description: {
      fr: "Un concept de solution technologique destiné à faciliter la communication grâce à la reconnaissance de la langue des signes.",
      en: "A technology concept designed to facilitate communication through sign language recognition.",
    },
    image: "/images/commusign.png",
    technologies: ["Python", "OpenCV", "MediaPipe"],
    status: "concept",
  },
  {
    id: 3,
    title: "EduInclusif",
    description: {
      fr: "Un concept de plateforme éducative visant à favoriser l'accès à l'apprentissage grâce aux technologies numériques inclusives.",
      en: "An educational platform concept focused on improving access to learning through inclusive digital technologies.",
    },
    image: "/images/eduinclusif.png",
    technologies: ["React", "Python", "PostgreSQL"],
    status: "concept",
  },
  {
    id: 4,
    title: "Fleurir LSC",
    description: {
      fr: "Un concept de projet consacré à la valorisation et à l'accessibilité de la langue des signes congolaise.",
      en: "A project concept dedicated to promoting and improving access to Congolese Sign Language.",
    },
    image: "/images/fleurir-lsc.png",
    technologies: ["React", "Python", "MediaPipe"],
    status: "concept",
  },
];

const ProjectsSection = () => {
  const { i18n } = useTranslation();

  const language = i18n.resolvedLanguage ?? i18n.language;
  const isFrench = language.startsWith("fr");

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-white/10 bg-[#0B1725] px-6 py-20 md:px-16 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* SECTION TITLE */}
        <div className="mb-16 text-center">
          <h2 className="section-title">
            {isFrench ? "Projets" : "Projects"}
          </h2>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111F30] shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[#20C5C8]/40 hover:shadow-2xl"
            >
              {/* PROJECT IMAGE */}
              <div className="relative aspect-video overflow-hidden bg-[#0B1725]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* PROJECT STATUS */}
                <span className="absolute left-4 top-4 rounded-full border border-[#20C5C8]/30 bg-[#0B1725]/90 px-4 py-2 text-xs font-semibold text-[#20C5C8] backdrop-blur">
                  {project.status === "development"
                    ? isFrench
                      ? "En développement"
                      : "In Development"
                    : isFrench
                      ? "Concept de projet"
                      : "Project Concept"}
                </span>
              </div>

              {/* PROJECT CONTENT */}
              <div className="p-7">
                <h3 className="mb-4 text-2xl font-bold text-white transition-colors duration-300 group-hover:text-[#20C5C8]">
                  {project.title}
                </h3>

                <p className="mb-7 text-justify leading-7 text-[#A9B8C8]">
                  {project.description[isFrench ? "fr" : "en"]}
                </p>

                {/* TECHNOLOGIES */}
                <div>
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#20C5C8]">
                    {isFrench ? "Technologies" : "Technologies"}
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-white/10 bg-[#0B1725] px-3 py-2 text-sm font-medium text-[#DCE6EF] transition-colors duration-300 hover:border-[#20C5C8]/50 hover:text-[#20C5C8]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* GITHUB BUTTON */}
        <div className="mt-14 flex justify-center">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cosmic-button inline-flex items-center justify-center gap-3"
          >
            <GitBranch size={20} />
            <span>
              {isFrench
                ? "Explorer mes dépôts GitHub"
                : "Explore My GitHub Repositories"}
            </span>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
