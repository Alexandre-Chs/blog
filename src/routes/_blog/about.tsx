import { createFileRoute, notFound } from '@tanstack/react-router'
import BlogArticle from '@/features/blog/BlogArticle'
import { blogSettingsAboutRead } from '@/features/blog/blog-settings-about-read.api'

export const Route = createFileRoute('/_blog/about')({
  loader: async () => {
    const about = await blogSettingsAboutRead()
    if (!about) throw notFound()
    return about
  },
  head: ({ match }) => ({
    meta: [{ title: `About - ${match.context.general.name}` }],
    links: match.context.baseUrl ? [{ rel: 'canonical', href: `${match.context.baseUrl}/about` }] : [],
  }),
  component: RouteComponent,
  notFoundComponent: () => <p className="m-auto text-neutral-500">About page not found.</p>,
})

function RouteComponent() {
  return <BlogArticle content={{ variant: 'page', title: 'About', content: Route.useLoaderData().value.content }} />
}
