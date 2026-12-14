"use client"

import Link from "next/link"
import { PortfolioProvider, usePortfolio } from "@/lib/portfolio-context"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingCodeBg } from "@/components/floating-code-bg"
import { FloatingContact } from "@/components/floating-contact"
import { blogPosts } from "@/lib/blog-posts"
import { ArrowLeft, ArrowRight, Calendar, Clock, BookOpen } from "lucide-react"

function BlogListInner() {
  const { language } = usePortfolio()

  return (
    <div className="relative min-h-screen bg-background flex flex-col">
      <FloatingCodeBg />
      <Navbar />
      <main className="relative z-10 flex-1 pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              {language === "id" ? "Kembali ke Beranda" : "Back to Home"}
            </Link>
            <p className="text-sm font-mono text-accent mb-2">{"<blog />"}</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              {language === "id"
                ? "Artikel, Tutorial & Catatan Teknis"
                : "Articles, Tutorials & Tech Notes"}
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              {language === "id"
                ? "Berbagi panduan praktis seputar digitalisasi UMKM, bisnis online, pengembangan web Next.js, dan sistem IoT."
                : "Practical guides on UMKM digitalization, online business, Next.js web development, and IoT systems."}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between rounded-xl p-6 bg-card border border-border card-glow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-accent/10 text-accent border border-accent/20">
                      <BookOpen className="w-3 h-3" />
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors mb-3 leading-snug">
                    {post.title[language]}
                  </h2>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {post.excerpt[language]}
                  </p>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-accent">
                    {language === "id" ? "Baca" : "Read"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}

export function BlogListClient() {
  return (
    <PortfolioProvider>
      <BlogListInner />
    </PortfolioProvider>
  )
}
