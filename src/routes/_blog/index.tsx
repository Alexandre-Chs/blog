import { createFileRoute } from '@tanstack/react-router'
import BlogHomePage from '@/features/blog/BlogHomePage'
import { blogArticlesPublishedRead } from '@/features/blog/blog-articles-published-read.api'

export const Route = createFileRoute('/_blog/')({
  loader: () => blogArticlesPublishedRead(),
  head: ({ match }) => ({
    links: match.context.baseUrl ? [{ rel: 'canonical', href: match.context.baseUrl }] : [],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return <BlogHomePage articles={Route.useLoaderData()} />
}
