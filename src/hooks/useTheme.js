import { useEffect, useState } from "react";
import { storage } from "../utils/storage";

export default function useTheme() {
  // 1. Initialize state with the user's preference (or default to system preference)
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load theme from storage
    storage.getItem("theme").then((savedTheme) => {
      if (savedTheme) {
        setTheme(savedTheme);
      }
    });
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const root = window.document.documentElement;

    // 2. Remove the old theme class and add the new one
    const prevTheme = theme === "dark" ? "light" : "dark";
    root.classList.remove(prevTheme);
    root.classList.add(theme);

    // 3. Save the choice to storage
    storage.setItem("theme", theme);
  }, [theme, mounted]);

  // 4. Return the theme and the function to toggle it
  return [theme, setTheme];
}