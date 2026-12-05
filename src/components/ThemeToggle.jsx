import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

import "./ThemeToggle.css";

const getInitialTheme = () => {
  try {
    return localStorage.getItem("aisolusoft-theme") || "dark";
  } catch {
    return "dark";
  }
};

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem("aisolusoft-theme", theme);
    } catch {
      // The theme still works if browser storage is unavailable.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? (
        <Sun size={19} />
      ) : (
        <Moon size={19} />
      )}

      <span>{theme === "dark" ? "Dark" : "Light"}</span>
    </button>
  );
}