
import { useEffect, useState } from "react";
import {
  Code,
  Menu,
  X,
  Languages,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const navItems = [
  { name: "Home", fr: "Accueil", href: "#home" },
  { name: "About", fr: "À propos", href: "#about" },
  { name: "Expertise", fr: "Expertise", href: "#expertise" },
  { name: "Projects", fr: "Projets", href: "#projects" },
  { name: "Experience", fr: "Expérience", href: "#experience" },
  { name: "Technologies", fr: "Technologies", href: "#technologies" },
  { name: "Contact", fr: "Contact", href: "#contact" },
];

const Navbar = () => {
  const { i18n } = useTranslation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const currentLanguage =
    i18n.resolvedLanguage ?? i18n.language;

  const isFrench = currentLanguage.startsWith("fr");

  // SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // CLOSE MENU WITH ESCAPE
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  // LANGUAGE CHANGE
  const handleLanguageChange = (language: "fr" | "en") => {
    setIsMenuOpen(false);
    void i18n.changeLanguage(language);
  };

  // CLOSE MENU WHEN CLICKING A LINK
  const handleNavigation = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled ? "shadow-lg shadow-black/10" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        {/* LOGO */}
        <a
          href="#home"
          onClick={handleNavigation}
          className="group flex items-center gap-2"
          aria-label="Ivod Mwamba - Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-6">
            <Code size={23} strokeWidth={2.5} />
          </span>

          <span className="font-heading text-xl font-extrabold tracking-tight">
            IVOD<span className="text-primary">.</span>
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label={isFrench ? "Navigation principale" : "Main navigation"}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
            >
              {isFrench ? item.fr : item.name}
            </a>
          ))}
        </nav>

        {/* DESKTOP LANGUAGE SWITCH */}
        <div className="hidden items-center gap-2 lg:flex">
          <Languages size={17} className="text-primary" />

          <button
            type="button"
            onClick={() => handleLanguageChange("fr")}
            aria-label="Passer en français"
            aria-pressed={isFrench}
            className={`text-xs font-bold transition-colors ${
              isFrench
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            FR
          </button>

          <span className="text-muted-foreground">/</span>

          <button
            type="button"
            onClick={() => handleLanguageChange("en")}
            aria-label="Switch to English"
            aria-pressed={!isFrench}
            className={`text-xs font-bold transition-colors ${
              !isFrench
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            EN
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
          aria-label={
            isMenuOpen
              ? isFrench
                ? "Fermer le menu"
                : "Close menu"
              : isFrench
                ? "Ouvrir le menu"
                : "Open menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        className={`absolute inset-x-0 top-full border-b border-border bg-background/95 px-6 pb-8 pt-5 shadow-xl backdrop-blur-xl transition-all duration-300 lg:hidden ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <nav
          className="flex flex-col gap-1"
          aria-label={isFrench ? "Navigation mobile" : "Mobile navigation"}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavigation}
              className="rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              {isFrench ? item.fr : item.name}
            </a>
          ))}
        </nav>

        {/* MOBILE LANGUAGE SWITCH */}
        <div className="mt-5 flex items-center justify-center gap-5 border-t border-border pt-5">
          <button
            type="button"
            onClick={() => handleLanguageChange("fr")}
            aria-pressed={isFrench}
            className={`font-bold ${
              isFrench ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Français
          </button>

          <button
            type="button"
            onClick={() => handleLanguageChange("en")}
            aria-pressed={!isFrench}
            className={`font-bold ${
              !isFrench ? "text-primary" : "text-muted-foreground"
            }`}
          >
            English
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
