
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const getInitialTheme = (): Theme => {
  if (typeof window === "undefined") {
    return "dark";
  }

  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const isDarkMode = theme === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    localStorage.setItem("theme", theme);
  }, [theme, isDarkMode]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDarkMode
          ? "Activer le mode clair"
          : "Activer le mode sombre"
      }
      aria-pressed={isDarkMode}
      title={isDarkMode ? "Mode clair" : "Mode sombre"}
      className="
        fixed right-5 top-5 z-50
        flex h-11 w-11 items-center justify-center
        rounded-full border border-border
        bg-card/80 text-foreground
        shadow-lg backdrop-blur-md
        transition-all duration-300
        hover:scale-110 hover:border-primary
        hover:shadow-primary/20
        active:scale-95
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-primary
      "
    >
      <span className="transition-transform duration-300">
        {isDarkMode ? (
          <Sun
            className="h-5 w-5 text-yellow-400"
            aria-hidden="true"
          />
        ) : (
          <Moon
            className="h-5 w-5 text-primary"
            aria-hidden="true"
          />
        )}
      </span>
    </button>
  );
};

export default ThemeToggle;
