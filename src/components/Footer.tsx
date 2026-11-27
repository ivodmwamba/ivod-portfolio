
import { useTranslation } from "react-i18next";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Code,
} from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

const footerLinks = [
  { name: "Home", fr: "Accueil", href: "#home" },
  { name: "About", fr: "À propos", href: "#about" },
  { name: "Expertise", fr: "Expertise", href: "#expertise" },
  { name: "Projects", fr: "Projets", href: "#projects" },
  { name: "Experience", fr: "Expérience", href: "#experience" },
  { name: "Technologies", fr: "Technologies", href: "#technologies" },
  { name: "Contact", fr: "Contact", href: "#contact" },
];

const Footer = () => {
  const { i18n } = useTranslation();

  const currentLanguage =
    i18n.resolvedLanguage ?? i18n.language;

  const isFrench = currentLanguage.startsWith("fr");

  const content = {
    tagline: isFrench
      ? "INGÉNIERIE LOGICIELLE · INNOVATION · INCLUSION"
      : "SOFTWARE ENGINEERING · INNOVATION · INCLUSION",

    description: isFrench
      ? "Je m'intéresse à la conception de solutions numériques modernes, accessibles et utiles, en mettant la technologie au service des personnes."
      : "I am passionate about creating modern, accessible and meaningful digital solutions, putting technology at the service of people.",

    navigation: isFrench
      ? "Navigation"
      : "Navigation",

    connect: isFrench
      ? "Restons en contact"
      : "Let's Connect",

    connectDescription: isFrench
      ? "Une idée, une collaboration ou une opportunité ? Prenons contact."
      : "Have an idea, collaboration or opportunity? Let's get in touch.",

    email: isFrench
      ? "M'envoyer un e-mail"
      : "Send me an email",

    rights: isFrench
      ? "Tous droits réservés."
      : "All rights reserved.",

    backToTop: isFrench
      ? "Retour en haut"
      : "Back to top",
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          {/* BRAND */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <Code
                size={28}
                className="mr-2 inline-block text-primary"
              />
              IVOD<span>.</span>
            </a>

            <p className="footer-tagline">
              {content.tagline}
            </p>

            <p className="footer-description">
              {content.description}
            </p>
          </div>

          {/* NAVIGATION */}
          <div className="footer-navigation">
            <h3>{content.navigation}</h3>

            <nav aria-label={content.navigation}>
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                  />
                  {isFrench ? link.fr : link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* CONTACT */}
          <div className="footer-social">
            <h3>{content.connect}</h3>

            <p>{content.connectDescription}</p>

            <a href="mailto:phillipngilibuma@gmail.com">
              <Mail size={17} aria-hidden="true" />
              {content.email}
            </a>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="footer-bottom">
          <p>
            © {CURRENT_YEAR} Ivod Mwamba. {content.rights}
          </p>

          <a href="#home" className="footer-back-top">
            {content.backToTop}
            <ArrowUp size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
