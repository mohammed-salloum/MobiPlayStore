import { useState, useEffect } from "react";
import { ThemeContext } from "./ThemeContextValue";

// ThemeProvider component to wrap the app and provide theme state
export const ThemeProvider = ({ children }) => {
  const themes = ["light", "reading", "dark", "colorblind"];

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved && themes.includes(saved) ? saved : "light";
  });

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};