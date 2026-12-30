import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      // The sitemap needs a full address, which is only known when the blog runs.
      GET: () =>
        new Response(
          `User-agent: *\nDisallow: /admin\n\nSitemap: ${process.env.BASE_URL?.replace(/\/$/, '')}/sitemap.xml\n`,
          { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
        ),
    },
  },
})
