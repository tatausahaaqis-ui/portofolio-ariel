"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { PortfolioProvider, usePortfolio } from "@/lib/portfolio-context"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingCodeBg } from "@/components/floating-code-bg"
import { FloatingContact } from "@/components/floating-contact"
import { Calculator, MessageCircle, Copy, Check, ExternalLink, ArrowLeft, Store } from "lucide-react"

function formatRupiah(value: number): string {
  if (!Number.isFinite(value)) return "Rp 0"
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}

function ToolsContent() {
  const { language } = usePortfolio()

  // Tool 1: Marketplace Pricing Calculator
  const [cost, setCost] = useState<string>("50000")
  const [profitTarget, setProfitTarget] = useState<string>("20000")
  const [adminFeePct, setAdminFeePct] = useState<string>("8")
  const [promoFeePct, setPromoFeePct] = useState<string>("4")
  const [affiliatePct, setAffiliatePct] = useState<string>("0")

  const pricing = useMemo(() => {
    const modal = Math.max(0, Number(cost) || 0)
    const profit = Math.max(0, Number(profitTarget) || 0)
    const totalFeePct =
      Math.max(0, Number(adminFeePct) || 0) +
      Math.max(0, Number(promoFeePct) || 0) +
      Math.max(0, Number(affiliatePct) || 0)

    const divisor = 1 - totalFeePct / 100
    if (divisor <= 0) {
      return { valid: false, sellingPrice: 0, totalFeeAmount: 0, netProfit: 0, totalFeePct }
    }

    const sellingPrice = (modal + profit) / divisor
    const totalFeeAmount = sellingPrice * (totalFeePct / 100)
    const netProfit = sellingPrice - modal - totalFeeAmount

    return {
      valid: true,
      sellingPrice,
      totalFeeAmount,
      netProfit,
      totalFeePct,
    }
  }, [cost, profitTarget, adminFeePct, promoFeePct, affiliatePct])

  // Tool 2: WhatsApp Link Generator
  const [waInput, setWaInput] = useState<string>("083147481830")
  const [waMessage, setWaMessage] = useState<string>(
    "Halo kak, saya mau pesan produknya. Apakah masih tersedia?"
  )
  const [copied, setCopied] = useState(false)

  const generatedWaLink = useMemo(() => {
    const digits = waInput.replace(/[^0-9]/g, "")
    const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits
    if (!normalized) return ""
    const encoded = encodeURIComponent(waMessage.trim())
    return encoded
      ? `https://wa.me/${normalized}?text=${encoded}`
      : `https://wa.me/${normalized}`
  }, [waInput, waMessage])

  const handleCopy = async () => {
    if (!generatedWaLink) return
    await navigator.clipboard.writeText(generatedWaLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative min-h-screen bg-background flex flex-col">
      <FloatingCodeBg />
      <Navbar />
      <main className="relative z-10 flex-1 pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back & Header */}
          <div className="mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              {language === "id" ? "Kembali ke Portofolio" : "Back to Portfolio"}
            </Link>
            <p className="text-sm font-mono text-accent mb-2">{"<free-tools />"}</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              {language === "id"
                ? "Tools Gratis untuk UMKM & Seller Online"
                : "Free Tools for Small Businesses & Online Sellers"}
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              {language === "id"
                ? "Hitung harga jual marketplace biar nggak rugi potongan admin, dan buat link WhatsApp order otomatis dalam hitungan detik."
                : "Calculate marketplace selling prices accurately after admin fees, and generate instant WhatsApp order links."}
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Tool 1: Marketplace Calculator */}
            <section className="bg-card border border-border rounded-xl p-6 card-glow">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">
                    {language === "id"
                      ? "Kalkulator Harga Jual Marketplace"
                      : "Marketplace Price Calculator"}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Shopee • TikTok Shop • Tokopedia
                  </p>
                </div>
              </div>

              {/* Quick Presets */}
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setAdminFeePct("8")
                    setPromoFeePct("4")
                    setAffiliatePct("0")
                  }}
                  className="px-3 py-1.5 rounded-md text-xs font-mono bg-secondary border border-border stabilo-btn cursor-pointer"
                >
                  Preset Shopee (12%)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAdminFeePct("6.5")
                    setPromoFeePct("3.5")
                    setAffiliatePct("5")
                  }}
                  className="px-3 py-1.5 rounded-md text-xs font-mono bg-secondary border border-border stabilo-btn cursor-pointer"
                >
                  Preset TikTok + Affiliate (15%)
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      {language === "id" ? "Modal / HPP (Rp)" : "Product Cost (Rp)"}
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={cost}
                      onChange={(e) => setCost(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      {language === "id" ? "Target Untung Bersih (Rp)" : "Target Net Profit (Rp)"}
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={profitTarget}
                      onChange={(e) => setProfitTarget(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      Admin (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      value={adminFeePct}
                      onChange={(e) => setAdminFeePct(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      Promo/Ongkir (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      value={promoFeePct}
                      onChange={(e) => setPromoFeePct(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      Affiliate (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      value={affiliatePct}
                      onChange={(e) => setAffiliatePct(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>

                {/* Result Box */}
                <div className="mt-6 p-4 rounded-lg bg-secondary/60 border border-border space-y-2">
                  {pricing.valid ? (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {language === "id" ? "Rekomendasi Harga Jual:" : "Recommended Price:"}
                        </span>
                        <span className="text-2xl font-bold text-accent">
                          {formatRupiah(pricing.sellingPrice)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
                        <span>
                          {language === "id"
                            ? `Total Potongan (${pricing.totalFeePct}%):`
                            : `Total Fees (${pricing.totalFeePct}%):`}
                        </span>
                        <span className="font-mono text-foreground">
                          -{formatRupiah(pricing.totalFeeAmount)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>
                          {language === "id" ? "Estimasi Untung Bersih:" : "Estimated Net Profit:"}
                        </span>
                        <span className="font-mono font-semibold text-accent">
                          {formatRupiah(pricing.netProfit)}
                        </span>
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-destructive">
                      {language === "id"
                        ? "Total persentase potongan tidak boleh 100% atau lebih."
                        : "Total fee percentage cannot be 100% or higher."}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Tool 2: WhatsApp Link Generator */}
            <section className="bg-card border border-border rounded-xl p-6 card-glow flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">
                      {language === "id"
                        ? "Generator Link WhatsApp"
                        : "WhatsApp Link Generator"}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      {language === "id"
                        ? "Bikin link order untuk bio IG, TikTok, & katalog"
                        : "Create order links for IG bio, TikTok & catalogs"}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      {language === "id" ? "Nomor WhatsApp" : "WhatsApp Number"}
                    </label>
                    <input
                      type="text"
                      value={waInput}
                      onChange={(e) => setWaInput(e.target.value)}
                      placeholder="081234567890"
                      className="w-full px-3 py-2 rounded-lg bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      {language === "id" ? "Pesan Otomatis" : "Pre-filled Message"}
                    </label>
                    <textarea
                      rows={3}
                      value={waMessage}
                      onChange={(e) => setWaMessage(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Generated Link Box */}
              <div className="mt-6 p-4 rounded-lg bg-secondary/60 border border-border space-y-3">
                <p className="text-xs font-mono text-muted-foreground break-all">
                  {generatedWaLink || "Masukkan nomor WhatsApp yang valid"}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={!generatedWaLink}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium disabled:opacity-50 stabilo-btn cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied
                      ? language === "id"
                        ? "Tersalin!"
                        : "Copied!"
                      : language === "id"
                        ? "Salin Link"
                        : "Copy Link"}
                  </button>
                  {generatedWaLink && (
                    <a
                      href={generatedWaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-card border border-border text-foreground text-xs font-medium stabilo-btn"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      {language === "id" ? "Tes Buka WA" : "Test Open WA"}
                    </a>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Conversion Banner */}
          <div className="mt-12 rounded-xl bg-card border border-accent/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 card-glow">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  {language === "id"
                    ? "Mau punya website katalog UMKM sendiri mulai Rp 150.000?"
                    : "Want your own UMKM catalog website starting from $10?"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === "id"
                    ? "Sudah termasuk domain/subdomain, server, katalog produk, dan tombol order WA."
                    : "Includes subdomain, server, product catalog, and direct WhatsApp checkout."}
                </p>
              </div>
            </div>
            <Link
              href="/#services"
              className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold whitespace-nowrap stabilo-btn"
            >
              {language === "id" ? "Lihat Paket Website" : "View Website Packages"}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}

export default function ToolsPage() {
  return (
    <PortfolioProvider>
      <ToolsContent />
    </PortfolioProvider>
  )
}
