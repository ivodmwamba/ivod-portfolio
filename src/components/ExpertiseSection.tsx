
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Code2,
  Monitor,
  Database,
  Server,
  Container,
  GitBranch,
  ShieldCheck,
  Palette,
  Accessibility,
  Layers3,
} from "lucide-react";

type CategoryId =
  | "all"
  | "languages"
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "tools"
  | "security"
  | "design";

type Skill = {
  name: string;
  category: Exclude<CategoryId, "all">;
};

const skills: Skill[] = [
  { name: "Python", category: "languages" },
  { name: "JavaScript", category: "languages" },
  { name: "TypeScript", category: "languages" },
  { name: "SQL", category: "languages" },
  { name: "HTML5", category: "languages" },
  { name: "CSS3", category: "languages" },

  { name: "React", category: "frontend" },
  { name: "Vite", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },

  { name: "FastAPI", category: "backend" },
  { name: "REST API", category: "backend" },

  { name: "PostgreSQL", category: "database" },

  { name: "Docker", category: "devops" },
  { name: "Linux", category: "devops" },

  { name: "Git", category: "tools" },
  { name: "VS Code", category: "tools" },

  { name: "OWASP", category: "security" },
  { name: "API Security", category: "security" },

  { name: "Figma", category: "design" },
  { name: "Web Accessibility", category: "design" },
];

const categories = [
  { id: "all", icon: Layers3 },
  { id: "languages", icon: Code2 },
  { id: "frontend", icon: Monitor },
  { id: "backend", icon: Server },
  { id: "database", icon: Database },
  { id: "devops", icon: Container },
  { id: "tools", icon: GitBranch },
  { id: "security", icon: ShieldCheck },
  { id: "design", icon: Accessibility },
] as const;

const categoryIcons = {
  languages: Code2,
  frontend: Monitor,
  backend: Server,
  database: Database,
  devops: Container,
  tools: GitBranch,
  security: ShieldCheck,
  design: Palette,
};

const translations = {
  fr: {
    eyebrow: "Compétences techniques",
    titleStart: "Mes",
    titleHighlight: "expertises",
    description:
      "Technologies et domaines techniques que j'utilise et que j'explore pour développer des applications modernes, des systèmes logiciels et des expériences numériques accessibles.",
    categories: {
      all: "Toutes",
      languages: "Langages",
      frontend: "Frontend",
      backend: "Backend",
      database: "Bases de données",
      devops: "DevOps",
      tools: "Outils",
      security: "Cybersécurité",
      design: "UI/UX & Accessibilité",
    },
    footer: "Développement · Innovation · Sécurité · Accessibilité",
  },
  en: {
    eyebrow: "Technical Skills",
    titleStart: "My",
    titleHighlight: "Expertise",
    description:
      "Technologies and technical disciplines I use and explore to build modern applications, software systems and accessible digital experiences.",
    categories: {
      all: "All Skills",
      languages: "Languages",
      frontend: "Frontend",
      backend: "Backend",
      database: "Databases",
      devops: "DevOps",
      tools: "Tools",
      security: "Cybersecurity",
      design: "UI/UX & Accessibility",
    },
    footer: "Development · Innovation · Security · Accessibility",
  },
};

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] =
    useState<CategoryId>("all");

  const { i18n } = useTranslation();

  const language = i18n.resolvedLanguage?.startsWith("fr")
    ? "fr"
    : "en";

  const t = translations[language];

  const filteredSkills = skills.filter(
    (skill) =>
      activeCategory === "all" ||
      skill.category === activeCategory
  );

  return (
    <section
      id="expertise"
      className="relative overflow-hidden bg-secondary/30 px-4 py-24"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            {t.eyebrow}
          </span>

          <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-5xl">
            {t.titleStart}{" "}
            <span className="text-primary">
              {t.titleHighlight}
            </span>
          </h2>

          <p className="text-base leading-7 text-muted-foreground md:text-lg">
            {t.description}
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="mb-12 flex flex-wrap justify-center gap-3"
          aria-label={
            language === "fr"
              ? "Filtrer les compétences"
              : "Filter skills"
          }
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  setActiveCategory(category.id)
                }
                aria-pressed={isActive}
                className={`
                  inline-flex items-center gap-2 rounded-full
                  border px-4 py-2.5 text-sm font-medium
                  transition-all duration-300
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-primary
                  ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-md"
                      : "border-border bg-background/70 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }
                `}
              >
                <Icon size={16} aria-hidden="true" />
                {t.categories[category.id]}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          aria-live="polite"
        >
          {filteredSkills.map((skill) => {
            const Icon = categoryIcons[skill.category];

            return (
              <article
                key={skill.name}
                className="
                  group rounded-xl border border-border
                  bg-card/80 p-6 backdrop-blur-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-primary/50
                  hover:shadow-lg
                "
              >
                <div className="flex items-center gap-4">
                  <div
                    className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-xl bg-primary/10
                      text-primary
                      transition-transform duration-300
                      group-hover:scale-110
                    "
                  >
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold tracking-tight">
                      {skill.name}
                    </h3>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {t.categories[skill.category]}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-14 border-t border-border pt-8 text-center">
          <p className="text-sm font-medium tracking-wide text-muted-foreground">
            {t.footer}
          </p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
