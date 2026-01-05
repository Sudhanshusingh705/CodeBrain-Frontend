import React, { createContext, useState, useEffect, useContext } from "react";

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  // Your state initialization logic is excellent and has been kept.
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        return savedTheme;
      }
      const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      return systemPrefersDark ? "dark" : "light";
    }
    return "light";
  });

  // ## THE FIX IS HERE ##
  // This effect is now more explicit about adding/removing the class.
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    console.log("Theme changed to:", theme);
    console.log("Root classes before:", root.className);
    console.log("Body classes before:", body.className);

    if (theme === "dark") {
      root.classList.add("dark");
      body.classList.add("dark-mode");
    } else {
      root.classList.remove("dark");
      body.classList.remove("dark-mode");
    }

    console.log("Root classes after:", root.className);
    console.log("Body classes after:", body.className);

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const setLightTheme = () => setTheme("light");
  const setDarkTheme = () => setTheme("dark");

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setLightTheme,
        setDarkTheme,
        isDark: theme === "dark",
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
