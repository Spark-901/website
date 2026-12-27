"use client"

import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useDocumentTheme } from "@/hooks/use-document-theme"
import { useIsClient } from "@/hooks/use-is-client"

export function ThemeToggle() {
  const isDark = useDocumentTheme() === "dark"
  const mounted = useIsClient()

  const toggleTheme = () => {
    const newIsDark = !isDark
    document.documentElement.classList.toggle("dark", newIsDark)
    localStorage.setItem("theme", newIsDark ? "dark" : "light")
  }

  if (!mounted) {
    return (
      <Button variant="ghost" size="sm">
        <Sun className="h-4 w-4" />
      </Button>
    )
  }

  return (
    <Button variant="ghost" size="sm" onClick={toggleTheme}>
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
