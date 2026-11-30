"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

export type ColorTheme = "signal" | "harbor" | "ochre" | "ink"
export type Mode = "dark" | "light"

interface ThemeContextType {
  mode: Mode
  theme: ColorTheme
  toggleMode: () => void
  setTheme: (theme: ColorTheme) => void
}

const ThemeContext = createContext<ThemeContextType>({
  mode: "light",
  theme: "signal",
  toggleMode: () => {},
  setTheme: () => {},
})

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<Mode>("light")
  const [theme, setThemeState] = useState<ColorTheme>("signal")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const savedMode = (localStorage.getItem("ise_mode") as Mode) || "light"
    const savedTheme = (localStorage.getItem("ise_theme") as ColorTheme) || "signal"
    setModeState(savedMode)
    setThemeState(savedTheme)
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const root = document.documentElement
    
    // Set dark/light class
    if (mode === "dark") {
      root.classList.add("dark")
      root.classList.remove("light")
    } else {
      root.classList.add("light")
      root.classList.remove("dark")
    }
    root.setAttribute("data-theme", theme)

    localStorage.setItem("ise_mode", mode)
    localStorage.setItem("ise_theme", theme)
  }, [mode, theme, mounted])

  const toggleMode = () => {
    setModeState(prev => (prev === "dark" ? "light" : "dark"))
  }

  const setTheme = (newTheme: ColorTheme) => {
    setThemeState(newTheme)
  }

  return (
    <ThemeContext.Provider value={{ mode, theme, toggleMode, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
