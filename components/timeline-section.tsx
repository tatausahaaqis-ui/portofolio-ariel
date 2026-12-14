"use client"

import { usePortfolio } from "@/lib/portfolio-context"
import { Briefcase, GraduationCap, Building2, Code2 } from "lucide-react"

export function TimelineSection() {
  const { language, data, t } = usePortfolio()

  const getIcon = (title: string, description: string) => {
    if (title.includes("Software Developer")) {
      return <Code2 className="w-5 h-5" />
    }
    if (description.includes("Guru") || description.includes("Teacher") || description.includes("Tata Usaha") || description.includes("Administration")) {
      return <Briefcase className="w-5 h-5" />
    }
    if (title.includes("Universitas") || title.includes("University") || title.includes("SMK")) {
      return <GraduationCap className="w-5 h-5" />
    }
    if (title.includes("PT") || title.includes("Japfa")) {
      return <Building2 className="w-5 h-5" />
    }
    return <Briefcase className="w-5 h-5" />
  }

  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-sm font-mono text-primary mb-2">{t("experience")}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t("timeline")}</h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {data.timeline.map((item, index) => (
              <div key={item.id} className="relative pl-12 sm:pl-20">
                {/* Timeline Dot */}
                <div className="absolute left-0 sm:left-4 w-8 h-8 rounded-full bg-card border-2 border-primary flex items-center justify-center text-primary">
                  {getIcon(item.title[language], item.description[language])}
                </div>

                {/* Content Card */}
                <div className="bg-card border border-border rounded-lg p-6 card-glow">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {item.title[language]}
                    </h3>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    {item.description[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
