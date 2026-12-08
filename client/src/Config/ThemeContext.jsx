import React, { createContext, useContext, useMemo, useState } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme, lightTheme } from "./Themes";

const ThemeContext = createContext(null);
const STORAGE_KEY = "coderoutine-theme-mode";

const getInitialThemeMode = () => {
  if (typeof window === "undefined") return "light";

  try {
    const savedMode = window.localStorage.getItem(STORAGE_KEY);
    if (savedMode === "light" || savedMode === "dark") return savedMode;
  } catch {
    // Storage can be unavailable in private browsing; system preference still works.
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export const useThemeContext = () => useContext(ThemeContext);

export const ThemeContextProvider = ({ children }) => {
  const [themeMode, setThemeMode] = useState(getInitialThemeMode);

  const toggleTheme = () => {
    setThemeMode((currentMode) => {
      const nextMode = currentMode === "light" ? "dark" : "light";
      try {
        window.localStorage.setItem(STORAGE_KEY, nextMode);
      } catch {
        // Keep the selection for this session even if storage is unavailable.
      }
      return nextMode;
    });
  };

  const theme = useMemo(
    () => (themeMode === "light" ? lightTheme : darkTheme),
    [themeMode]
  );

  React.useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
    document.documentElement.style.colorScheme = themeMode;
  }, [themeMode]);

  return (
    <ThemeContext.Provider value={{ themeMode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};
