"use client"

import Link from "next/link"
import { PortfolioProvider, usePortfolio } from "@/lib/portfolio-context"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingCodeBg } from "@/components/floating-code-bg"
import { FloatingContact } from "@/components/floating-contact"
import type { BlogPost } from "@/lib/blog-posts"
import { ArrowLeft, Calendar, Clock, Store } from "lucide-react"

function BlogPostInner({ post }: { post: BlogPost }) {
  const { language } = usePortfolio()

  return (
    <div className="relative min-h-screen bg-background flex flex-col">
      <FloatingCodeBg />
      <Navbar />
      <main className="relative z-10 flex-1 pt-28 pb-20">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {language === "id" ? "Kembali ke Blog" : "Back to Blog"}
          </Link>

          <div className="glass-panel rounded-2xl p-6 sm:p-10 mb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-4">
              <span className="px-2.5 py-1 rounded-full font-mono bg-accent/10 text-accent border border-accent/20">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold text-foreground mb-4 leading-tight">
              {post.title[language]}
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 pb-8 border-b border-border">
              {post.excerpt[language]}
            </p>

            <div className="space-y-8">
              {post.sections.map((section, idx) => (
                <section key={idx} className="space-y-2.5">
                  <h2 className="text-xl font-bold text-foreground">
                    {section.heading[language]}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {section.body[language]}
                  </p>
                </section>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-card border border-accent/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 card-glow">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  {language === "id"
                    ? "Butuh website atau tools untuk bisnismu?"
                    : "Need a website or tools for your business?"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === "id"
                    ? "Lihat paket website UMKM Rp 150rb, tools gratis, dan karya kami di Showcase."
                    : "Explore Rp 150k UMKM website packages, free tools, and works in Showcase."}
                </p>
              </div>
            </div>
            <Link
              href="/showcase"
              className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold whitespace-nowrap stabilo-btn"
            >
              {language === "id" ? "Buka Showcase" : "Open Showcase"}
            </Link>
          </div>
        </article>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}

export function BlogPostClient({ post }: { post: BlogPost }) {
  return (
    <PortfolioProvider>
      <BlogPostInner post={post} />
    </PortfolioProvider>
  )
}
