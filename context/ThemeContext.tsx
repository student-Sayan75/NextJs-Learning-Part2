"use client";
import { createContext, useContext, useState, ReactNode } from "react";

const MainContext = createContext<{
  theme: string;
  toggleTheme: () => void;
} | null>(null);

export const MainProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };
  return (
    <MainContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </MainContext.Provider>
  );
};

export const useMainContext = () => {
  const context = useContext(MainContext);
  if (!context) {
    throw new Error("useMainContext must be used within a MainProvider");
  }
  return context;
};
