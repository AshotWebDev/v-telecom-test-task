import { createContext, useState, useEffect } from "react";

const ThemeContext = createContext();

 function ThemeProvider({ children }) {
  const initialMode =
    typeof window !== "undefined"
      ? localStorage.getItem("theme") || "system"
      : "system";

  const [mode, setMode] = useState(initialMode);

  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = () => {
      const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

      const finalMode =
        mode === "system" ? (systemDark ? "dark" : "light") : mode;

      root.classList.remove("dark", "light");
      root.classList.add(finalMode);

      localStorage.setItem("theme", mode);
    };

    applyTheme();

    // Refresh when OS theme changes (only when system mode)
    const watcher = window.matchMedia("(prefers-color-scheme: dark)");
    watcher.addEventListener("change", applyTheme);

    return () => watcher.removeEventListener("change", applyTheme);
  }, [mode]);

  const toggle = () => {
    setMode(prev => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ mode, setMode, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export { ThemeContext, ThemeProvider };
