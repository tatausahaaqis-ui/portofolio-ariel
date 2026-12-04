import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { blogPosts } from "@/lib/blog-posts"
import { BlogPostClient } from "@/components/blog-post-client"

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) {
    return { title: "Artikel Tidak Ditemukan" }
  }
  return {
    title: post.title.id,
    description: post.excerpt.id,
    keywords: post.keywords,
    openGraph: {
      title: post.title.id,
      description: post.excerpt.id,
      type: "article",
      publishedTime: post.publishedAt,
    },
  }
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) {
    notFound()
  }
  return <BlogPostClient post={post} />
}
