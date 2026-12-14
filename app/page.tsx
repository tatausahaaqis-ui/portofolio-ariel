"use client"

import { PortfolioProvider } from "@/lib/portfolio-context"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TimelineSection } from "@/components/timeline-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { AdminDashboard } from "@/components/admin-dashboard"
import { FloatingCodeBg } from "@/components/floating-code-bg"
import { FloatingContact } from "@/components/floating-contact"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Khairil Zibran",
  url: "https://portofolio-khairi.vercel.app",
  jobTitle: "Software Developer & IT Professional",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bogor",
    addressRegion: "Jawa Barat",
    addressCountry: "ID",
  },
  sameAs: [
    "https://www.instagram.com/mkz_khairi",
    "https://www.tiktok.com/@khairi_mkz",
  ],
}

export default function Home() {
  return (
    <PortfolioProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="relative min-h-screen bg-background">
        <FloatingCodeBg />
        <Navbar />
        <main className="relative z-10">
          <HeroSection />
          <TimelineSection />
          <TechStackSection />
          <ContactSection />
        </main>
        <Footer />
        <FloatingContact />
        <AdminDashboard />
      </div>
    </PortfolioProvider>
  )
}
