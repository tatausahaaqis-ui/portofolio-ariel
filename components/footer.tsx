"use client"

import { usePortfolio } from "@/lib/portfolio-context"
import { Terminal, Heart } from "lucide-react"

export function Footer() {
  const { language, data } = usePortfolio()

  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo & Name */}
          <div className="flex items-center gap-2 text-muted-foreground">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="font-mono text-sm">{data.name}</span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            {language === "id" ? "Dibuat dengan" : "Built with"}
            <Heart className="w-3.5 h-3.5 text-primary fill-primary" />
            {language === "id" ? "oleh" : "by"} MKZ &copy; {new Date().getFullYear()}
          </p>

          {/* Tech */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground">
              Next.js + Tailwind CSS
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
