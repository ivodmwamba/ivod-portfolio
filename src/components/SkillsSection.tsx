
import { useTranslation } from "react-i18next";
import {
  Code2,
  Database,
  Globe,
  Monitor,
  Server,
  Wrench,
} from "lucide-react";

type SkillCategory = {
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  icon: typeof Code2;
  skills: string[];
};

const skillCategories: SkillCategory[] = [
  {
    titleFr: "Développement logiciel",
    titleEn: "Software Development",
    descriptionFr: "Conception et développement d'applications.",
    descriptionEn: "Application design and development.",
    icon: Code2,
    skills: ["Python", "JavaScript", "TypeScript", "React"],
  },
  {
    titleFr: "Développement web",
    titleEn: "Web Development",
    descriptionFr: "Création d'interfaces web modernes.",
    descriptionEn: "Building modern web interfaces.",
    icon: Globe,
    skills: ["HTML5", "CSS3", "Tailwind CSS", "Vite"],
  },
  {
    titleFr: "Backend et API",
    titleEn: "Backend & APIs",
    descriptionFr: "Développement de services et d'API.",
    descriptionEn: "Building services and APIs.",
    icon: Server,
    skills: ["FastAPI", "REST API", "Uvicorn"],
  },
  {
    titleFr: "Données",
    titleEn: "Data & Databases",
    descriptionFr: "Gestion et organisation des données.",
    descriptionEn: "Data management and organization.",
    icon: Database,
    skills: ["SQL", "PostgreSQL"],
  },
  {
    titleFr: "Systèmes et environnements",
    titleEn: "Systems & Environments",
    descriptionFr: "Utilisation des environnements informatiques.",
    descriptionEn: "Working with computing environments.",
    icon: Monitor,
    skills: ["Linux", "Windows", "PowerShell"],
  },
  {
    titleFr: "Outils de développement",
    titleEn: "Development Tools",
    descriptionFr: "Outils pour construire et gérer des projets.",
    descriptionEn: "Tools for building and managing projects.",
    icon: Wrench,
    skills: ["Git", "Docker", "VS Code"],
  },
];

const SkillsSection = () => {
  const { i18n } = useTranslation();

  const language = i18n.resolvedLanguage ?? i18n.language;
  const isFrench = language.startsWith("fr");

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-white/10 bg-[#0B1725] px-6 py-20 md:px-16 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* SECTION HEADER */}
        <div className="mb-14 text-center">
          <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.3em] text-[#20C5C8]">
            {isFrench ? "Mon expertise" : "My Expertise"}
          </span>

          <h2 className="section-title">
            {isFrench ? "Mes compétences" : "My Skills"}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#B8C9D8] sm:text-base">
            {isFrench
              ? "Les technologies, les outils et les environnements que j'étudie et utilise dans mes projets."
              : "The technologies, tools and environments I study and use in my projects."}
          </p>
        </div>

        {/* SKILL CATEGORIES */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.titleEn}
                className="group rounded-2xl border border-white/10 bg-[#111F30] p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#20C5C8]/50 hover:shadow-2xl"
              >
                {/* ICON */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#20C5C8]/20 bg-[#20C5C8]/10 text-[#20C5C8] transition-all duration-300 group-hover:bg-[#20C5C8] group-hover:text-[#0B1725]">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                {/* TITLE */}
                <h3 className="mb-2 text-lg font-bold text-white transition-colors group-hover:text-[#20C5C8]">
                  {isFrench ? category.titleFr : category.titleEn}
                </h3>

                {/* DESCRIPTION */}
                <p className="mb-6 text-sm leading-6 text-[#91A5B8]">
                  {isFrench
                    ? category.descriptionFr
                    : category.descriptionEn}
                </p>

                {/* TECHNOLOGIES */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-[#0B1725] px-3 py-2 text-xs font-medium text-[#B8C9D8] transition-colors hover:border-[#20C5C8]/40 hover:text-[#20C5C8]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* FOOTER MESSAGE */}
        <div className="mt-12 text-center">
          <p className="text-sm text-[#91A5B8]">
            {isFrench
              ? "En apprentissage continu · En construction · Orienté vers l'innovation"
              : "Continuous learning · Building experience · Innovation focused"}
          </p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
