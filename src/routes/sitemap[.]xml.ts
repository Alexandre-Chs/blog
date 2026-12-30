import { createFileRoute } from '@tanstack/react-router'
import { and, desc, isNotNull, lte } from 'drizzle-orm'
import { articles } from '@/db/schema'
import { db } from '@/index'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      // Reads the database on each request, so a new article is listed without a deployment.
      GET: async () => {
        const baseUrl = process.env.BASE_URL?.replace(/\/$/, '')
        // ponytail: one sitemap holds 50,000 addresses, split it beyond that
        const published = await db
          .select({ slug: articles.slug, updatedAt: articles.updatedAt })
          .from(articles)
          .where(and(isNotNull(articles.publishedAt), lte(articles.publishedAt, new Date())))
          .orderBy(desc(articles.publishedAt))

        const urls = [
          `<url><loc>${baseUrl}/</loc></url>`,
          `<url><loc>${baseUrl}/about</loc></url>`,
          ...published.map(
            ({ slug, updatedAt }) =>
              `<url><loc>${baseUrl}/${encodeURIComponent(slug)}</loc><lastmod>${updatedAt.toISOString()}</lastmod></url>`,
          ),
        ]

        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
          { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
        )
      },
    },
  },
})
