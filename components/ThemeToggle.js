import React from "react";
import useTheme from "../src/hooks/useTheme";

const ThemeToggle = () => {
  const [theme, setTheme] = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 bg-gray-200 dark:bg-gray-700 rounded-full transition-colors duration-200 focus:outline-none"
    >
      {/* Simple Icon Logic */}
      {theme === "light" ? (
        <span role="img" aria-label="moon">🌙 Dark</span>
      ) : (
        <span role="img" aria-label="sun">☀️ Light</span>
      )}
    </button>
  );
};

export default ThemeToggle;