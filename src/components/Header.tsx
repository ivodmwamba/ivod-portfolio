
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "./Icon";

const navigation = [
  { label: "home", href: "#home" },
  { label: "about", href: "#about" },
  { label: "expertise", href: "#expertise" },
  { label: "projects", href: "#projects" },
  { label: "experience", href: "#experience" },
  { label: "technologies", href: "#technologies" },
  { label: "contact", href: "#contact" },
] as const;

function Header() {
  const { t, i18n } = useTranslation();

  const [menuOpen, setMenuOpen] = useState(false);
  const isFrench = i18n.language.startsWith("fr");

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const changeLanguage = (language: "fr" | "en") => {
    void i18n.changeLanguage(language);
    closeMenu();
  };

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container flex min-h-[76px] items-center justify-between gap-6">

        {/* BRAND */}
        <a
          href="#home"
          className="font-heading text-2xl font-bold tracking-tight"
          aria-label="IVOD MWAMBA - Home"
          onClick={closeMenu}
        >
          IM<span className="text-accent">.</span>
        </a>

        {/* MAIN NAVIGATION */}
        <nav
          id="main-navigation"
          className={`
            ${menuOpen ? "flex" : "hidden"}
            absolute left-0 top-full z-50 w-full flex-col gap-5
            border-b border-white/10 bg-[#0B1422] p-6 shadow-xl
            md:static md:flex md:w-auto md:flex-row md:items-center
            md:gap-5 md:border-0 md:bg-transparent md:p-0 md:shadow-none
          `}
          aria-label={
            isFrench ? "Navigation principale" : "Main navigation"
          }
        >
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className="flex items-center text-sm text-muted transition-colors duration-300 hover:text-accent"
            >
              {t(`navigation.${item.label}`)}
            </a>
          ))}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-4">

          {/* LANGUAGE SWITCHER */}
          <div
            className="flex items-center gap-2 font-mono text-xs font-semibold"
            aria-label={isFrench ? "Choisir la langue" : "Select language"}
          >
            <button
              type="button"
              onClick={() => changeLanguage("fr")}
              className={`transition-colors duration-300 ${
                isFrench ? "text-accent" : "text-muted hover:text-white"
              }`}
              aria-label="Français"
              aria-pressed={isFrench}
            >
              FR
            </button>

            <span className="text-muted">/</span>

            <button
              type="button"
              onClick={() => changeLanguage("en")}
              className={`transition-colors duration-300 ${
                !isFrench ? "text-accent" : "text-muted hover:text-white"
              }`}
              aria-label="English"
              aria-pressed={!isFrench}
            >
              EN
            </button>
          </div>

          {/* DESKTOP CTA */}
          <a
            href="#contact"
            className="btn btn-primary hidden md:inline-flex"
          >
            {t("navigation.talk")}
            <Icon name="external" size={16} />
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            className="
              flex size-10 items-center justify-center
              rounded border border-white/10 text-white
              transition-colors duration-300
              hover:border-accent hover:text-accent
              md:hidden
            "
            aria-label={
              menuOpen
                ? isFrench
                  ? "Fermer le menu"
                  : "Close menu"
                : isFrench
                  ? "Ouvrir le menu"
                  : "Open menu"
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            <Icon name={menuOpen ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
