// This context provides global font settings (size and family)
// and persists user preferences in localStorage.

import { useState, useEffect } from "react";
import { FontContext } from "./FontContextValue";

export const FontProvider = ({ children }) => {
  const [fontSize, setFontSize] = useState(() => {
    return parseInt(localStorage.getItem("fontSize"), 10) || 15;
  });

  const [fontFamily, setFontFamily] = useState(() => {
    return localStorage.getItem("fontFamily") || "'Inter'";
  });

  useEffect(() => {
    document.documentElement.style.setProperty("--main-font-size", `${fontSize}px`);
    document.documentElement.style.setProperty("--main-font", fontFamily);

    localStorage.setItem("fontSize", fontSize);
    localStorage.setItem("fontFamily", fontFamily);
  }, [fontSize, fontFamily]);

  return (
    <FontContext.Provider value={{ fontSize, setFontSize, fontFamily, setFontFamily }}>
      {children}
    </FontContext.Provider>
  );
};