"use client"

import { usePortfolio } from "@/lib/portfolio-context"
import { ExternalLink, Layers } from "lucide-react"

export function ProjectsSection() {
  const { data, t, language } = usePortfolio()

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-sm font-mono text-primary mb-2">{"// " + t("projects")}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t("liveProjects")}</h2>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {data.projects.map((project, index) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-card border border-border rounded-xl p-6 card-glow hover:border-primary/50 transition-all"
            >
              {/* Project Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                    <Layers className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">
                    {language === "id" ? "Karya" : "Work"} {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>

              {/* Project Title */}
              <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-3">
                {project.title}
              </h3>

              {/* Project Description */}
              {project.description && (
                <p className="text-sm text-muted-foreground mb-3">
                  {project.description[language]}
                </p>
              )}

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-secondary text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Visit Button */}
              <div className="mt-6 pt-4 border-t border-border">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                  {t("visitProject")}
                  <ExternalLink className="w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
