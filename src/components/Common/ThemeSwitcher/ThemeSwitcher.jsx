
import React, { useContext } from "react";
import { ThemeContext } from "../../../context/ThemeContextValue";
import { FaSun, FaMoon, FaEye, FaBook } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import "./ThemeSwitcher.css";

/**
 * ThemeSwitcher component allows the user to switch between available themes.
 * Supports light, dark, colorblind, and reading modes.
 *
 * @param {boolean} onlyLight - If true, only shows themes other than dark
 * @param {boolean} onlyDark - If true, only shows the dark theme
 * @param {boolean} displayInline - Controls if container displays inline
 */
function ThemeSwitcher({
  onlyLight = false,
  onlyDark = false,
  displayInline = false,
}) {
  const { theme, setTheme, themes } = useContext(ThemeContext);

  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const themeMap = {
    light: FaSun,
    dark: FaMoon,
    colorblind: FaEye,
    reading: FaBook,
  };

  let displayedThemes = themes;

  if (onlyLight) {
    displayedThemes = themes.filter((th) => th !== "dark");
  }

  if (onlyDark) {
    displayedThemes = themes.filter((th) => th === "dark");
  }

  const containerClass = [
    "theme-container",
    displayInline ? "inline" : "",
    isRTL ? "rtl" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={containerClass}>
      {displayedThemes.map((th) => (
        <button
          key={th}
          className={`theme-btn theme-${th} ${theme === th ? "active" : ""}`}
          onClick={() => setTheme(th)}
        >
          {React.createElement(themeMap[th], {
            className: "theme-icon",
          })}
          <span className="theme-name">{t(`themes.${th}`)}</span>
        </button>
      ))}
    </div>
  );
}

export default ThemeSwitcher;
