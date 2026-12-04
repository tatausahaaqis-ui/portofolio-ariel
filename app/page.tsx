"use client"

import { PortfolioProvider } from "@/lib/portfolio-context"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TimelineSection } from "@/components/timeline-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { ProjectsSection } from "@/components/projects-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { AdminDashboard } from "@/components/admin-dashboard"

export default function Home() {
  return (
    <PortfolioProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <TimelineSection />
          <TechStackSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
        <AdminDashboard />
      </div>
    </PortfolioProvider>
  )
}
