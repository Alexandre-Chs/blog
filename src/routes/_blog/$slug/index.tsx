import { createFileRoute, notFound } from '@tanstack/react-router'
import BlogArticle from '@/features/blog/BlogArticle'
import BlogArticleNotFound from '@/features/blog/BlogArticleNotFound'
import { blogArticleRead } from '@/features/blog/blog-article-read.api'
import { articleExcerpt } from '@/utils/articleExcerpt'

export const Route = createFileRoute('/_blog/$slug/')({
  loader: async ({ params }) => {
    const article = await blogArticleRead({ data: { slug: params.slug } })
    if (!article) throw notFound()
    return article
  },
  head: ({ loaderData: article, match }) => {
    if (!article) return { meta: [{ title: 'Article not found' }] }

    const { baseUrl, general } = match.context
    const description = articleExcerpt(article.content)
    const image = article.thumbnail?.thumbnailUrl

    return {
      meta: [
        { title: `${article.title} - ${general.name}` },
        { name: 'description', content: description },
        { property: 'og:type', content: 'article' },
        { property: 'og:site_name', content: general.name },
        { property: 'og:title', content: article.title },
        { property: 'og:description', content: description },
        ...(image ? [{ property: 'og:image', content: image }] : []),
        { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' },
        {
          'script:ld+json': {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: article.title,
            description,
            image: image ?? undefined,
            url: baseUrl && `${baseUrl}/${article.slug}`,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
            // An account can have no name: the blog itself signs the article then.
            author: article.authorName
              ? { '@type': 'Person', name: article.authorName }
              : { '@type': 'Organization', name: general.name },
            publisher: { '@type': 'Organization', name: general.name },
          },
        },
      ],
      links: baseUrl ? [{ rel: 'canonical', href: `${baseUrl}/${article.slug}` }] : [],
    }
  },
  component: RouteComponent,
  notFoundComponent: BlogArticleNotFound,
})

function RouteComponent() {
  const article = Route.useLoaderData()
  return <BlogArticle content={{ variant: 'article', ...article }} />
}
