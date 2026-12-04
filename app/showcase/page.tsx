import type { Metadata } from "next"
import { ShowcaseClient } from "@/components/showcase-client"

export const metadata: Metadata = {
  title: "Showcase — Layanan Website, Tools Gratis & Karya",
  description:
    "Jasa pembuatan website UMKM mulai Rp 150.000, kalkulator harga jual marketplace & generator link WhatsApp gratis, serta karya aplikasi web dan IoT oleh Muhammad Khairil Zibran.",
  keywords: [
    "Jasa Website UMKM 150rb",
    "Kalkulator Harga Jual Shopee",
    "Generator Link WhatsApp",
    "Portofolio Karya Web Developer",
    "Muhammad Khairil Zibran",
  ],
}

export default function ShowcasePage() {
  return <ShowcaseClient />
}
