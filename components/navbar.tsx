"use client"

import { useState } from "react"
import Link from "next/link"
import { usePortfolio } from "@/lib/portfolio-context"
import { Moon, Sun, Globe, Menu, X } from "lucide-react"
import { LoginModal } from "./login-modal"

export function Navbar() {
  const { language, setLanguage, theme, setTheme, t, isAdmin, logout } = usePortfolio()
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: "/#about", label: t("about") },
    { href: "/#experience", label: t("experience") },
    { href: "/showcase", label: t("showcase") },
    { href: "/blog", label: t("blog") },
    { href: "/#contact", label: t("contact") }
  ]

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-border/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5" aria-label="MKZ - Beranda">
              <span className="flex items-center justify-center h-9 px-2 rounded-lg bg-[#0b0f14] border border-[#39ff14]/30 shadow-[0_0_12px_rgba(57,255,20,0.25)]">
                <img src="/logo-mkz.png" alt="Logo MKZ" width={40} height={24} className="h-6 w-auto" />
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-2.5 py-1.5 rounded-md text-sm text-muted-foreground stabilo-btn"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              {/* Language Switcher */}
              <button
                onClick={() => setLanguage(language === "id" ? "en" : "id")}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm text-muted-foreground stabilo-btn cursor-pointer"
                title={language === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
              >
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline uppercase">{language}</span>
              </button>

              {/* Theme Switcher */}
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-md text-muted-foreground stabilo-btn cursor-pointer"
                title={theme === "dark" ? t("lightMode") : t("darkMode")}
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Admin Button */}
              {isAdmin ? (
                <button
                  onClick={logout}
                  className="px-3 py-1.5 rounded-md text-xs font-mono bg-primary text-primary-foreground stabilo-btn cursor-pointer"
                >
                  {t("logout")}
                </button>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="px-3 py-1.5 rounded-md text-xs font-mono text-muted-foreground stabilo-btn cursor-pointer"
                >
                  {t("adminLogin")}
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      <LoginModal open={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>
  )
}
