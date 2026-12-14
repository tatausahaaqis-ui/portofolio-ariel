"use client"

import Link from "next/link"
import { PortfolioProvider, usePortfolio } from "@/lib/portfolio-context"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingCodeBg } from "@/components/floating-code-bg"
import { FloatingContact } from "@/components/floating-contact"
import { ServicesSection } from "@/components/services-section"
import { FreeToolsSection } from "@/components/free-tools-section"
import { ProjectsSection } from "@/components/projects-section"
import { ArrowLeft, Store, Wrench, Layers } from "lucide-react"

function ShowcaseInner() {
  const { language } = usePortfolio()

  return (
    <div className="relative min-h-screen bg-background flex flex-col">
      <FloatingCodeBg />
      <Navbar />
      <main className="relative z-10 flex-1 pt-24">
        {/* Showcase Hero / Quick Jump */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            {language === "id" ? "Kembali ke Beranda" : "Back to Home"}
          </Link>

          <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-sm font-mono text-accent mb-2">{"<showcase />"}</p>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                {language === "id"
                  ? "Layanan, Tools Gratis & Karya"
                  : "Services, Free Tools & Works"}
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                {language === "id"
                  ? "Semua solusi digital dalam satu halaman: pesan jasa pembuatan website mulai Rp 150rb, pakai tools gratis untuk UMKM, dan jelajahi karya yang sudah dibuat."
                  : "All digital solutions in one place: order website services, use free UMKM tools, and explore completed works."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-panel text-sm font-medium text-foreground stabilo-btn"
              >
                <Store className="w-4 h-4" />
                {language === "id" ? "1. Layanan" : "1. Services"}
              </a>
              <a
                href="#tools"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-panel text-sm font-medium text-foreground stabilo-btn"
              >
                <Wrench className="w-4 h-4" />
                {language === "id" ? "2. Tools Gratis" : "2. Free Tools"}
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-panel text-sm font-medium text-foreground stabilo-btn"
              >
                <Layers className="w-4 h-4" />
                {language === "id" ? "3. Karya" : "3. Works"}
              </a>
            </div>
          </div>
        </div>

        {/* Exact Order: 1. Layanan -> 2. Tools Gratis -> 3. Karya */}
        <ServicesSection />
        <FreeToolsSection />
        <ProjectsSection />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}

export function ShowcaseClient() {
  return (
    <PortfolioProvider>
      <ShowcaseInner />
    </PortfolioProvider>
  )
}
