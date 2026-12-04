"use client"

import { PortfolioProvider } from "@/lib/portfolio-context"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TimelineSection } from "@/components/timeline-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { ProjectsSection } from "@/components/projects-section"
import { ServicesSection } from "@/components/services-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { AdminDashboard } from "@/components/admin-dashboard"
import { FloatingCodeBg } from "@/components/floating-code-bg"

export default function Home() {
  return (
    <PortfolioProvider>
      <div className="relative min-h-screen bg-background">
        <FloatingCodeBg />
        <Navbar />
        <main className="relative z-10">
          <HeroSection />
          <TimelineSection />
          <TechStackSection />
          <ServicesSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
        <AdminDashboard />
      </div>
    </PortfolioProvider>
  )
}
