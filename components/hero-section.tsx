"use client"

import { useEffect, useState } from "react"
import { usePortfolio } from "@/lib/portfolio-context"
import { Download, Award, ExternalLink } from "lucide-react"

export function HeroSection() {
  const { language, data, t } = usePortfolio()
  const [displayedTitle, setDisplayedTitle] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  
  const fullTitle = data.title[language]
  const statusText = data.status[language]

  useEffect(() => {
    setDisplayedTitle("")
    setIsTyping(true)
    let index = 0
    
    const typingInterval = setInterval(() => {
      if (index < fullTitle.length) {
        setDisplayedTitle(fullTitle.slice(0, index + 1))
        index++
      } else {
        setIsTyping(false)
        clearInterval(typingInterval)
      }
    }, 50)

    return () => clearInterval(typingInterval)
  }, [fullTitle])

  // Convert Google Drive view link to direct image link
  const getDirectImageUrl = (driveUrl: string) => {
    const match = driveUrl.match(/\/d\/([^/]+)/)
    if (match) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w400`
    }
    return driveUrl
  }

  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel">
              <span className="w-2.5 h-2.5 rounded-full bg-[#39ff14] status-pulse" />
              <span className="text-sm text-foreground/85">{statusText}</span>
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              {data.name}
            </h1>

            {/* Typing Title */}
            <div className="h-12 sm:h-14">
              <p className="text-xl sm:text-2xl font-mono text-primary neon-glow">
                <span className="text-muted-foreground">{">"}</span>{" "}
                {displayedTitle}
                <span className={`typing-cursor ${!isTyping ? "opacity-0" : ""}`}>|</span>
              </p>
            </div>

            {/* Bio */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              {language === "id" 
                ? "Membangun solusi digital inovatif dengan fokus pada sistem IoT, otomatisasi, dan pengembangan web full-stack. Berpengalaman dalam leadership dan public speaking."
                : "Building innovative digital solutions with a focus on IoT systems, automation, and full-stack web development. Experienced in leadership and public speaking."
              }
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href={data.cvLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium stabilo-btn"
              >
                <Download className="w-4 h-4" />
                {t("downloadCV")}
              </a>
              <a
                href={data.certificatesLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg glass-panel text-foreground font-medium stabilo-btn"
              >
                <Award className="w-4 h-4" />
                {t("allCertificates")}
                <ExternalLink className="w-3 h-3 opacity-50" />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl" />
              
              {/* Image Container */}
              <div className="glitch-photo relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-[#39ff14]/40 shadow-2xl">
                <img
                  src={getDirectImageUrl(data.profileImage)}
                  alt={data.name}
                  className="glitch-base w-full h-full object-cover"
                  crossOrigin="anonymous"
                />
                <img
                  src={getDirectImageUrl(data.profileImage)}
                  alt=""
                  aria-hidden="true"
                  className="glitch-layer glitch-layer-1"
                  crossOrigin="anonymous"
                />
                <img
                  src={getDirectImageUrl(data.profileImage)}
                  alt=""
                  aria-hidden="true"
                  className="glitch-layer glitch-layer-2"
                  crossOrigin="anonymous"
                />
                <div className="glitch-scanlines" aria-hidden="true" />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-primary/50 rounded-tr-lg" />
              <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-primary/50 rounded-bl-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
