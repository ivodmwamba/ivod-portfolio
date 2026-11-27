
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";

const ScrollUp = () => {
  const [visible, setVisible] = useState(false);
  const { i18n } = useTranslation();

  const isFrench = i18n.language.startsWith("fr");

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      aria-label={
        isFrench ? "Retour en haut de la page" : "Scroll to top"
      }
      title={isFrench ? "Retour en haut" : "Back to top"}
      className="
        fixed bottom-6 right-6 z-50
        flex h-12 w-12 items-center justify-center
        rounded-full border border-[#20C5C8]/50
        bg-[#081827] text-[#20C5C8]
        shadow-lg transition-all duration-300
        hover:-translate-y-1
        hover:bg-[#20C5C8]
        hover:text-[#081827]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#20C5C8]
      "
    >
      <ArrowUp className="h-6 w-6" aria-hidden="true" />
    </button>
  );
};

export default ScrollUp;
