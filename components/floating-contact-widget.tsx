"use client"

import { useState } from "react"
import Link from "next/link"
import { MessageCircle, X, Mail, Phone, Music2, Layers } from "lucide-react"
import { usePortfolio } from "@/lib/portfolio-context"

function formatWhatsAppUrl(raw: string): string {
  const digits = raw.replace(/[^0-9]/g, "")
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits
  return `https://wa.me/${normalized}`
}

export function FloatingContactWidget() {
  const { data, language } = usePortfolio()
  const [open, setOpen] = useState(false)

  const items = [
    {
      label: "WhatsApp",
      href: formatWhatsAppUrl(data.contact.whatsapp),
      icon: <Phone className="w-5 h-5" />,
      color: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Instagram",
      href: data.social.instagram,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      color: "text-pink-500",
    },
    {
      label: "Email",
      href: `mailto:${data.contact.email}`,
      icon: <Mail className="w-5 h-5" />,
      color: "text-blue-500",
    },
    {
      label: "TikTok",
      href: data.social.tiktok,
      icon: <Music2 className="w-5 h-5" />,
      color: "text-foreground",
    },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Expanded social/contact icons */}
      {open && (
        <div className="flex flex-col items-end gap-2.5 animate-in fade-in slide-in-from-bottom-3 duration-200">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.label === "Email" ? undefined : "_blank"}
              rel={item.label === "Email" ? undefined : "noopener noreferrer"}
              aria-label={item.label}
              className="group flex items-center gap-2.5"
            >
              <span className="px-2.5 py-1 rounded-md text-xs font-medium glass-panel text-foreground opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                {item.label}
              </span>
              <span
                className={`w-11 h-11 rounded-full glass-panel flex items-center justify-center ${item.color} stabilo-btn shadow-lg`}
              >
                {item.icon}
              </span>
            </a>
          ))}
        </div>
      )}

      {/* Floating Showcase Button with animated highlight label */}
      <div className="flex items-center gap-2.5">
        {!open && (
          <Link
            href="/showcase"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel border border-[#39ff14]/50 text-xs font-medium text-foreground shadow-md stabilo-btn"
          >
            <span>
              {language === "id" ? "Lihat projek saya disini" : "View my projects here"}
            </span>
            <span className="animate-nudge-x" aria-hidden="true">
              👉
            </span>
          </Link>
        )}
        <Link
          href="/showcase"
          aria-label="Showcase"
          title="Showcase"
          className="w-12 h-12 rounded-full glass-panel border border-[#39ff14]/45 text-foreground flex items-center justify-center shadow-lg stabilo-btn"
        >
          <Layers className="w-5 h-5" />
        </Link>
      </div>

      {/* Main Floating Message Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={language === "id" ? "Hubungi Saya" : "Contact Me"}
        aria-expanded={open}
        className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-xl stabilo-btn cursor-pointer border border-[#39ff14]/40"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  )
}
