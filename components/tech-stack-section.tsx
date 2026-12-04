"use client"

import { usePortfolio } from "@/lib/portfolio-context"

const techColors: Record<string, string> = {
  "JavaScript": "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20",
  "React/Next.js": "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
  "Tailwind CSS": "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
  "RFID & IoT Systems": "bg-primary/10 text-primary border-primary/20",
  "ESP32": "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  "Network Architecture": "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  "Systems Automation": "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  "Public Speaking": "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
  "Leadership": "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20"
}

export function TechStackSection() {
  const { data, t } = usePortfolio()

  return (
    <section className="py-24 bg-secondary/20 backdrop-blur-[2px]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <p className="text-sm font-mono text-primary mb-2">{"<skills />"}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t("techStack")}</h2>
        </div>

        {/* Tech Stack Grid */}
        <div className="flex flex-wrap justify-center gap-3">
          {data.techStack.map((tech) => (
            <span
              key={tech}
              className={`px-4 py-2 rounded-lg text-sm font-medium border cursor-default stabilo-btn ${
                techColors[tech] || "bg-primary/10 text-primary border-primary/20"
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Decorative Code Block */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="bg-card border border-border rounded-lg overflow-hidden card-glow">
            <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-muted-foreground">skills.ts</span>
            </div>
            <pre className="p-4 text-sm font-mono overflow-x-auto">
              <code>
                <span className="text-purple-500 dark:text-purple-400">const</span>{" "}
                <span className="text-blue-500 dark:text-blue-400">developer</span>{" "}
                <span className="text-foreground">=</span> {"{"}
                {"\n"}
                {"  "}
                <span className="text-green-600 dark:text-green-400">name</span>
                <span className="text-foreground">:</span>{" "}
                <span className="text-orange-500 dark:text-orange-400">{'"Muhammad Khairil Zibran"'}</span>,
                {"\n"}
                {"  "}
                <span className="text-green-600 dark:text-green-400">role</span>
                <span className="text-foreground">:</span>{" "}
                <span className="text-orange-500 dark:text-orange-400">{'"Full-Stack Developer"'}</span>,
                {"\n"}
                {"  "}
                <span className="text-green-600 dark:text-green-400">passion</span>
                <span className="text-foreground">:</span>{" "}
                <span className="text-orange-500 dark:text-orange-400">{'"Building Digital Solutions"'}</span>,
                {"\n"}
                {"  "}
                <span className="text-green-600 dark:text-green-400">status</span>
                <span className="text-foreground">:</span>{" "}
                <span className="text-primary">{'"available"'}</span>
                {"\n"}
                {"}"};
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
