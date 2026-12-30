import { createServerFn } from '@tanstack/react-start'
import z from 'zod'
import { eq } from 'drizzle-orm'
import { articles } from '@/db/schema'
import { db } from '@/index'
import { adminMiddleware } from '@/middlewares/admin'
import { generateUniqueSlug } from '@/utils/slug'

const articlesArticleUpdateSchema = z.object({
  articleId: z.uuid(),
  title: z.string().min(1),
  content: z.string().min(1),
  publishedAt: z.coerce.date().nullable(),
})

export const articlesArticleUpdate = createServerFn({ method: 'POST' })
  .middleware([adminMiddleware])
  .inputValidator(articlesArticleUpdateSchema)
  .handler(async ({ data }) => {
    const { articleId, title, content } = data
    const trimmedTitle = title.trim()

    const [current] = await db
      .select({ title: articles.title, slug: articles.slug, publishedAt: articles.publishedAt })
      .from(articles)
      .where(eq(articles.id, articleId))
      .limit(1)

    // An article online keeps its address, or its links and its place in search engines are lost.
    const isOnline = current?.publishedAt && current.publishedAt <= new Date()
    const slug =
      current && (isOnline || current.title === trimmedTitle) ? current.slug : await generateUniqueSlug(trimmedTitle)

    const [updatedArticle] = await db
      .update(articles)
      .set({
        title: trimmedTitle,
        slug,
        content,
        updatedAt: new Date(),
        publishedAt: data.publishedAt ?? null,
      })
      .where(eq(articles.id, articleId))
      .returning()

    return { success: true, article: updatedArticle }
  })
