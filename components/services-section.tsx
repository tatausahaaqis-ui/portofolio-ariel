"use client"

import Link from "next/link"
import { usePortfolio } from "@/lib/portfolio-context"
import { Check, MessageCircle, Sparkles, Store, Globe, Cpu, ArrowRight } from "lucide-react"

function formatWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/[^0-9]/g, "")
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`
  }
  return digits
}

export function ServicesSection() {
  const { language, data } = usePortfolio()
  const waNumber = formatWhatsAppNumber(data.contact.whatsapp)

  const packages = [
    {
      id: "umkm",
      icon: Store,
      badge: language === "id" ? "Paling Laris" : "Best Value",
      featured: true,
      name: language === "id" ? "Website UMKM Hemat" : "UMKM Starter Website",
      price: language === "id" ? "Rp 150.000" : "$10",
      period: language === "id" ? "sekali bayar / tahun pertama" : "one-time / first year",
      description:
        language === "id"
          ? "Cocok untuk warung, toko, jasa lokal, atau UMKM yang ingin langsung tampil online dan terima orderan."
          : "Ideal for local shops, small businesses, or services ready to go online and receive orders.",
      features:
        language === "id"
          ? [
              "Profil usaha, jam buka & Google Maps",
              "Katalog produk / daftar menu rapi",
              "Tombol order langsung ke WhatsApp",
              "Sudah termasuk server & subdomain",
              "Tampilan responsif (HP & Laptop)",
            ]
          : [
              "Business profile, hours & Google Maps",
              "Clean product catalog / menu list",
              "Direct WhatsApp order button",
              "Server & subdomain included",
              "Mobile & desktop responsive",
            ],
    },
    {
      id: "landing",
      icon: Globe,
      badge: language === "id" ? "Profesional" : "Professional",
      featured: false,
      name: language === "id" ? "Landing Page & Company Profile" : "Landing Page & Company Profile",
      price: language === "id" ? "Rp 450.000" : "$30",
      period: language === "id" ? "terima beres" : "turnkey setup",
      description:
        language === "id"
          ? "Untuk brand, klinik, sekolah, atau bisnis yang butuh tampilan eksklusif dan kredibel."
          : "For brands, clinics, schools, or businesses needing an exclusive, credible presence.",
      features:
        language === "id"
          ? [
              "Desain modern custom (Light & Dark mode)",
              "Optimasi SEO dasar agar mudah dicari",
              "Form konsultasi & integrasi sosial media",
              "Gratis setup Vercel / Cloudflare Pages",
              "2x revisi desain & konten",
            ]
          : [
              "Modern custom design (Light & Dark mode)",
              "Basic SEO optimization for search",
              "Consultation form & social integration",
              "Free Vercel / Cloudflare Pages setup",
              "2x design & content revisions",
            ],
    },
    {
      id: "custom",
      icon: Cpu,
      badge: language === "id" ? "Custom System" : "Custom System",
      featured: false,
      name: language === "id" ? "Web App & Otomatisasi" : "Web App & Automation",
      price: language === "id" ? "Mulai Rp 1,5 Jt" : "From $100",
      period: language === "id" ? "sesuai kompleksitas" : "based on scope",
      description:
        language === "id"
          ? "Sistem khusus dengan database, dashboard admin, absensi RFID/IoT, atau portal keuangan."
          : "Tailored system with database, admin dashboard, RFID/IoT attendance, or finance portal.",
      features:
        language === "id"
          ? [
              "Full-stack Next.js + Database",
              "Dashboard admin & hak akses user",
              "Integrasi IoT / RFID / API pihak ketiga",
              "Support & maintenance bulanan tersedia",
              "Dokumentasi & panduan penggunaan",
            ]
          : [
              "Full-stack Next.js + Database",
              "Admin dashboard & user roles",
              "IoT / RFID / third-party API integration",
              "Monthly support & maintenance available",
              "Documentation & usage guide",
            ],
    },
  ]

  return (
    <section id="services" className="py-24 bg-secondary/20 backdrop-blur-[2px]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <p className="text-sm font-mono text-primary mb-2">{"<services />"}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {language === "id" ? "Jasa Pembuatan Website" : "Website Development Services"}
          </h2>
          <p className="text-muted-foreground">
            {language === "id"
              ? "Pilih paket yang sesuai kebutuhan bisnismu. Konsultasi gratis sebelum mulai."
              : "Choose the package that fits your business needs. Free consultation before we start."}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg) => {
            const Icon = pkg.icon
            const message =
              language === "id"
                ? `Halo Khairil, saya tertarik pesan paket *${pkg.name}* (${pkg.price}). Boleh diskusi lebih lanjut?`
                : `Hi Khairil, I'm interested in ordering the *${pkg.name}* package (${pkg.price}). Can we discuss?`
            const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-xl p-6 bg-card border card-glow ${
                  pkg.featured
                    ? "border-accent ring-1 ring-accent/30"
                    : "border-border"
                }`}
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono ${
                        pkg.featured
                          ? "bg-accent text-accent-foreground font-semibold"
                          : "bg-secondary text-muted-foreground border border-border"
                      }`}
                    >
                      {pkg.featured && <Sparkles className="w-3 h-3" />}
                      {pkg.badge}
                    </span>
                  </div>

                  {/* Title & Price */}
                  <h3 className="text-xl font-bold text-foreground mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-3xl font-bold text-foreground">{pkg.price}</span>
                    <span className="text-xs text-muted-foreground">/ {pkg.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-foreground">
                        <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg text-sm font-semibold stabilo-btn ${
                    pkg.featured
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground border border-border"
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  {language === "id" ? "Pesan via WhatsApp" : "Order via WhatsApp"}
                </a>
              </div>
            )
          })}
        </div>

        {/* Free Tools Banner */}
        <div className="mt-12 rounded-xl bg-card border border-border p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 card-glow">
          <div>
            <p className="text-xs font-mono text-accent uppercase tracking-wider mb-1">
              {language === "id" ? "Alat Bantu Gratis" : "Free Utilities"}
            </p>
            <h3 className="text-lg font-semibold text-foreground">
              {language === "id"
                ? "Butuh hitung harga jual Shopee/TikTok atau bikin link WA?"
                : "Need a marketplace pricing calculator or WhatsApp link generator?"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {language === "id"
                ? "Gunakan tools gratis untuk pelaku UMKM dan seller online tanpa perlu login."
                : "Use our free tools for UMKM and online sellers without signing up."}
            </p>
          </div>
          <Link
            href="/showcase#tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium whitespace-nowrap stabilo-btn"
          >
            {language === "id" ? "Buka Tools Gratis" : "Open Free Tools"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
