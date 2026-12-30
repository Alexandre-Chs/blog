import { Link } from '@tanstack/react-router'

export default function BlogArticleNotFound() {
  return (
    <div className="mx-auto w-full max-w-2xl py-24 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
      <p className="text-xs uppercase tracking-[0.35em] text-neutral-400">404</p>
      <p className="mt-4 text-2xl font-semibold text-neutral-900">Article not found</p>
      <p className="mt-3 text-base leading-relaxed text-neutral-600">
        This page does not exist or is no longer online.{' '}
        <Link to="/" className="underline">
          See all articles
        </Link>
      </p>
    </div>
  )
}
