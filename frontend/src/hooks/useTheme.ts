"use client"

import { useEffect, useState } from "react"

type Theme = "light" | "dark"

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    // Si no hay preferencia guardada → empezamos en "light" (o "dark" si prefieres)
    if (typeof window === "undefined") return "light"
    const saved = localStorage.getItem("theme") as Theme
    return saved || "light"
  })

  useEffect(() => {
    const root = window.document.documentElement

    // Siempre limpiamos primero
    root.classList.remove("light", "dark")

    // Aplicamos SOLO el tema elegido
    root.classList.add(theme)

    // Guardamos la elección del usuario
    localStorage.setItem("theme", theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light")
  }

  return { theme, toggleTheme }
}