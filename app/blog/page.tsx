import type { Metadata } from "next"
import { BlogListClient } from "@/components/blog-list-client"

export const metadata: Metadata = {
  title: "Blog — Panduan UMKM, Web Development & IoT",
  description:
    "Kumpulan artikel dan panduan praktis seputar digitalisasi UMKM, kalkulasi harga marketplace, Next.js, dan sistem IoT oleh Muhammad Khairil Zibran.",
  keywords: [
    "Blog Web Developer Indonesia",
    "Tips Bisnis UMKM",
    "Tutorial Next.js & IoT",
    "Muhammad Khairil Zibran",
  ],
}

export default function BlogPage() {
  return <BlogListClient />
}
