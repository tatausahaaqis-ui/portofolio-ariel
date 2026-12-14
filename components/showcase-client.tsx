"use client"

import { PortfolioProvider } from "@/lib/portfolio-context"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingCodeBg } from "@/components/floating-code-bg"
import { ServicesSection } from "@/components/services-section"
import { FreeToolsSection } from "@/components/free-tools-section"
import { ProjectsSection } from "@/components/projects-section"

function ShowcaseInner() {
  return (
    <div className="relative min-h-screen bg-background flex flex-col">
      <FloatingCodeBg />
      <Navbar />
      <main className="relative z-10 flex-1 pt-16">
        {/* Exact Order: 1. Layanan -> 2. Tools Gratis -> 3. Karya */}
        <ServicesSection />
        <FreeToolsSection />
        <ProjectsSection />
      </main>
      <Footer />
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
