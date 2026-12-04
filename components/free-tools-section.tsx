"use client"

import { useState, useMemo } from "react"
import { usePortfolio } from "@/lib/portfolio-context"
import { Calculator, MessageCircle, Copy, Check, ExternalLink } from "lucide-react"

function formatRupiah(value: number): string {
  if (!Number.isFinite(value)) return "Rp 0"
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}

export function FreeToolsSection() {
  const { language } = usePortfolio()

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

    return { valid: true, sellingPrice, totalFeeAmount, netProfit, totalFeePct }
  }, [cost, profitTarget, adminFeePct, promoFeePct, affiliatePct])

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
    return encoded ? `https://wa.me/${normalized}?text=${encoded}` : `https://wa.me/${normalized}`
  }, [waInput, waMessage])

  const handleCopy = async () => {
    if (!generatedWaLink) return
    await navigator.clipboard.writeText(generatedWaLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="tools" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <p className="text-sm font-mono text-primary mb-2">{"<free-tools />"}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            {language === "id" ? "Tools Gratis UMKM & Seller" : "Free UMKM & Seller Tools"}
          </h2>
          <p className="text-muted-foreground">
            {language === "id"
              ? "Hitung harga jual marketplace biar nggak rugi potongan admin, dan buat link WhatsApp order otomatis."
              : "Calculate marketplace selling prices after admin fees and generate instant WhatsApp order links."}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Tool 1: Marketplace Calculator */}
          <div className="bg-card border border-border rounded-xl p-6 card-glow">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {language === "id"
                    ? "Kalkulator Harga Jual Marketplace"
                    : "Marketplace Price Calculator"}
                </h3>
                <p className="text-xs text-muted-foreground">Shopee • TikTok Shop • Tokopedia</p>
              </div>
            </div>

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
          </div>

          {/* Tool 2: WhatsApp Link Generator */}
          <div className="bg-card border border-border rounded-xl p-6 card-glow flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    {language === "id" ? "Generator Link WhatsApp" : "WhatsApp Link Generator"}
                  </h3>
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
          </div>
        </div>
      </div>
    </section>
  )
}
