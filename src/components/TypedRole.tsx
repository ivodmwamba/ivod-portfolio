
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Typed from "typed.js";

const TypedRole = () => {
  const elementRef = useRef<HTMLSpanElement>(null);
  const { i18n } = useTranslation();

  const isFrench = i18n.resolvedLanguage?.startsWith("fr") ??
    i18n.language.startsWith("fr");

  useEffect(() => {
    if (!elementRef.current) return;

    const strings = isFrench
      ? [
          "Je suis développeur logiciel junior.",
          "Je suis développeur Front-End.",
          "Je m'intéresse au design UI/UX inclusif.",
          "Je développe des solutions technologiques inclusives.",
        ]
      : [
          "I'm a Junior Software Developer.",
          "I'm a Front-End Developer.",
          "I'm interested in Inclusive UI/UX Design.",
          "I develop inclusive technology solutions.",
        ];

    const typed = new Typed(elementRef.current, {
      strings,
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 1800,
      startDelay: 300,
      loop: true,
      smartBackspace: true,
      showCursor: true,
      cursorChar: "|",
      contentType: "html",
    });

    return () => {
      typed.destroy();
    };
  }, [isFrench]);

  return (
    <span
      className="text-accent"
      aria-label={
        isFrench
          ? "Développeur logiciel junior, développeur Front-End et passionné par les technologies inclusives"
          : "Junior Software Developer, Front-End Developer and inclusive technology enthusiast"
      }
    >
      <span ref={elementRef} aria-hidden="true" />
    </span>
  );
};

export default TypedRole;
