
import { useTranslation } from "react-i18next";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TypedRole from "./components/TypedRole";
import AboutMe from "./components/AboutMe";
import StarBackground from "./components/StarBackground";
import WaveBackground from "./components/WaveBackground";
import ThemeToggle from "./components/ThemeToggle";
import ScrollUp from "./components/ScrollUp";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjetsSection";

function App() {
  const { i18n } = useTranslation();

  const language =
    (i18n.resolvedLanguage ?? i18n.language).startsWith("fr")
      ? "fr"
      : "en";

  const isFrench = language === "fr";

  const content = {
    introduction: isFrench
      ? "Je m'intéresse à la création de solutions numériques modernes, au développement d'applications web et à la conception d'expériences accessibles grâce à la technologie."
      : "I am passionate about building modern digital solutions, developing web applications and creating accessible user experiences through technology.",

    exploreProjects: isFrench
      ? "Découvrir mes projets"
      : "Explore Projects",

    contactMe: isFrench ? "Me contacter" : "Contact Me",

    experienceTitle: isFrench ? "Expérience" : "Experience",

    experienceDescription: isFrench
      ? "Mes activités professionnelles et mon développement continu."
      : "My professional activities and continuous development.",

    officeTitle: isFrench
      ? "Bureautique et ventes"
      : "Office Administration & Sales",

    officeSubtitle: isFrench
      ? "Activité professionnelle"
      : "Professional Activity",

    officeDescription: isFrench
      ? "Activités liées aux tâches bureautiques, à la gestion de documents, au service client et aux opérations de vente."
      : "Experience in office tasks, document management, customer service and sales operations.",

    developerTitle: isFrench
      ? "Développement logiciel indépendant"
      : "Independent Software Development",

    developerSubtitle: isFrench
      ? "Apprentissage et projets personnels"
      : "Personal Learning & Projects",

    developerDescription: isFrench
      ? "Développement de compétences pratiques à travers des projets personnels, des exercices de programmation et un apprentissage continu."
      : "Developing practical skills through personal projects, programming exercises and continuous learning.",

    contactTitle: isFrench
      ? "Construisons quelque chose de"
      : "Let's Build Something",

    contactHighlight: isFrench ? "grand" : "Great",

    contactDescription: isFrench
      ? "Je suis ouvert aux opportunités professionnelles, aux collaborations et aux projets technologiques utiles."
      : "I am open to professional opportunities, collaborations and meaningful technology projects.",

    contactButton: isFrench ? "Me contacter" : "Get in Touch",
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <StarBackground />

      <div className="relative z-10">
        <Navbar />

        <ThemeToggle />

        {/* HOME */}
        <section
          id="home"
          className="relative isolate flex min-h-screen scroll-mt-24 items-center overflow-hidden px-6 pb-20 pt-32 md:px-16"
        >
          <WaveBackground />

          <div className="mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2">
            <div className="text-center">
              <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
                Ivod <span className="text-primary">Mwamba</span>
              </h1>

              <div className="mt-5 min-h-[90px] text-2xl font-semibold text-primary md:text-3xl">
                <TypedRole />
              </div>

              <p className="mx-auto mt-7 max-w-xl leading-8 text-muted-foreground">
                {content.introduction}
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a
                  href="#projects"
                  className="rounded-lg bg-primary px-7 py-3 font-bold text-primary-foreground transition duration-300 hover:-translate-y-1 hover:opacity-90"
                >
                  {content.exploreProjects}
                </a>

                <a
                  href="#contact"
                  className="rounded-lg border border-primary px-7 py-3 font-semibold text-primary transition duration-300 hover:bg-primary hover:text-primary-foreground"
                >
                  {content.contactMe}
                </a>
              </div>
            </div>

            {/* PROFILE IMAGE */}
            <div className="flex justify-center">
              <div className="relative h-72 w-72 overflow-hidden rounded-full border-4 border-primary shadow-[0_0_60px_rgba(32,197,200,0.2)] md:h-96 md:w-96">
                <img
                  src="/images/ivod-mwamba.jpg"
                  alt="Ivod Mwamba"
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <AboutMe />

        {/* SKILLS */}
        <SkillsSection />

        {/* PROJECTS */}
        <ProjectsSection />

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="scroll-mt-24 bg-secondary/30 px-6 py-24 md:px-16"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              title={content.experienceTitle}
              description={content.experienceDescription}
            />

            <div className="mt-14 grid gap-7 text-left md:grid-cols-2">
              <ExperienceCard
                title={content.officeTitle}
                subtitle={content.officeSubtitle}
                description={content.officeDescription}
              />

              <ExperienceCard
                title={content.developerTitle}
                subtitle={content.developerSubtitle}
                description={content.developerDescription}
              />
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="scroll-mt-24 bg-secondary/30 px-6 py-24 text-center md:px-16"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              {content.contactTitle}{" "}
              <span className="text-primary">
                {content.contactHighlight}
              </span>
            </h2>

            <p className="mt-7 leading-8 text-muted-foreground">
              {content.contactDescription}
            </p>

            <a
              href="mailto:phillipngilibuma@gmail.com"
              className="mt-9 inline-block rounded-lg bg-primary px-8 py-4 font-bold text-primary-foreground transition duration-300 hover:-translate-y-1 hover:opacity-90"
            >
              {content.contactButton}
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <Footer />

        {/* SCROLL TO TOP */}
        <ScrollUp />
      </div>
    </main>
  );
}

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-4xl font-bold md:text-5xl">
        {title}
      </h2>

      <p className="mt-5 leading-8 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function ExperienceCard({
  title,
  subtitle,
  description,
}: {
  title: string;
  subtitle: string;
  description: string;
}) {
  return (
    <article className="rounded-2xl border border-border bg-card p-7 transition duration-300 hover:border-primary/50">
      <p className="font-semibold text-primary">
        {subtitle}
      </p>

      <h3 className="mt-4 text-2xl font-bold">
        {title}
      </h3>

      <p className="mt-5 leading-8 text-muted-foreground">
        {description}
      </p>
    </article>
  );
}

export default App;
