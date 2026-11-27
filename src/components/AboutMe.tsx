
import { useTranslation } from "react-i18next";

const AboutMe = () => {
  const { i18n } = useTranslation();

  const language = i18n.resolvedLanguage ?? i18n.language;
  const isFrench = language.startsWith("fr");

  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-white/10 bg-[#111F30]"
    >
      <div className="container py-20 md:py-28">

        {/* SECTION TITLE */}
        <div className="mb-14 text-center">
          <h2 className="section-title">
            {isFrench ? (
              <>
                Qui suis-je<span className="text-[#20C5C8]"> ?</span>
              </>
            ) : (
              <>
                Who Am <span className="text-[#20C5C8]">I?</span>
              </>
            )}
          </h2>
        </div>

        {/* PROFILE PHOTO LEFT + INTRODUCTION RIGHT */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* LEFT: PROFILE PHOTO */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md">

              {/* CYAN LIGHT EFFECT */}
              <div className="absolute inset-10 rounded-full bg-[#20C5C8]/20 blur-3xl" />

              
            {/* TRANSPARENT PHOTO */}
            <img
            src="/images/dist/images/ivod-mwamba.png"
            alt="Ivod Mwamba"
            className="relative z-10 mx-auto h-auto max-h-[520px] w-full object-contain"
            loading="lazy"
            />

            </div>
          </div>

          {/* RIGHT: PERSONAL INTRODUCTION */}
          <div className="flex flex-col justify-center space-y-6 text-justify">

            <h3 className="mb-2 text-center font-heading text-2xl font-bold sm:text-3xl">
              Ivod Mwamba
            </h3>

            {/* PARAGRAPH 1 */}
            <p className="text-base leading-8 text-[#A8B7C7]">
              {isFrench
                ? "Je suis Ivod Mwamba, développeur logiciel en formation et passionné par l'ingénierie logicielle, les technologies web modernes et l'inclusion numérique."
                : "I am Ivod Mwamba, an aspiring software developer passionate about software engineering, modern web technologies, and digital inclusion."}
            </p>

            {/* PARAGRAPH 2 */}
            <p className="text-base leading-8 text-[#A8B7C7]">
              {isFrench
                ? "Mon parcours dans la technologie a commencé par la curiosité et un intérêt profond pour la programmation. À travers l'apprentissage continu et la réalisation de projets pratiques, je développe progressivement mes compétences en développement web, en programmation et en conception d'interfaces utilisateur."
                : "My journey in technology began with curiosity and a strong interest in programming. Through continuous learning and hands-on projects, I am progressively developing my skills in web development, programming, and user interface design."}
            </p>

            {/* PARAGRAPH 3 */}
            <p className="text-base leading-8 text-[#A8B7C7]">
              {isFrench
                ? "J'aime explorer de nouvelles technologies, résoudre des problèmes et concevoir des solutions numériques modernes, accessibles et faciles à utiliser."
                : "I enjoy exploring new technologies, solving problems, and creating modern, accessible, and user-friendly digital solutions."}
            </p>

          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutMe;
