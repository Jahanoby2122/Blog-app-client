import { blogService } from '@/services/blog.service'
import React from 'react'
import { Eye, CalendarDays, MessageCircle, User2, Tag, Clock, ArrowLeft } from 'lucide-react'
import Link from 'next/link'



export async function generateStaticParams() {
  const { data } = await blogService.getBlogPost()

  const result =data?.data?.map((blog: { id: string }) => ({id: blog.id,})).slice(0, 2) || []

  console.log('Generated static params for blogs:', result)

  return result
}





const BlogPageId = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const { data } = await blogService.getBlogPostById(id)

  const blog = data

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-BD', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })

  const formatDateTime = (dateStr: string) =>
    new Date(dateStr).toLocaleString('en-BD', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })

  // Estimate reading time (avg 200 words/min)
  const wordCount = blog?.content?.split(/\s+/)?.length ?? 0
  const readingTime = Math.max(1, Math.ceil(wordCount / 200))

  return (
    <div className="min-h-screen ">
      <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">

        {/* Back link */}
        <Link
          href="/blogs"
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft size={15} />
          Back to blogs
        </Link>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* ── Main Content ── */}
          <div className="lg:col-span-2 space-y-4">

            {/* Hero card */}
            <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">

              {/* Thumbnail / Hero */}
              <div className="relative h-[280px] w-full bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-700">
                {blog?.thumbnail ? (
                  <img
                    src={blog.thumbnail}
                    alt={blog.title}
                    className="h-full w-full object-cover"
                  />
                ) : null}

                {/* Always overlay title at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  {/* Badges */}
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
                      ${blog?.status === 'PUBLISHED'
                        ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/30'
                        : 'bg-slate-500/20 text-slate-200 ring-1 ring-slate-400/30'
                      }`}>
                      {blog?.status}
                    </span>
                    {blog?.isFeature && (
                      <span className="inline-flex items-center rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-medium text-amber-200 ring-1 ring-amber-400/30">
                        Featured
                      </span>
                    )}
                  </div>

                  <h1 className="text-2xl font-bold leading-tight text-white md:text-3xl">
                    {blog?.title}
                  </h1>
                </div>
              </div>

              {/* Meta bar */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-slate-100 bg-slate-50 px-6 py-3">
                <span className="flex items-center gap-1.5 text-sm text-slate-500">
                  <User2 size={14} className="text-slate-400" />
                  {blog?.AuthorId}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-slate-500">
                  <CalendarDays size={14} className="text-slate-400" />
                  {formatDate(blog?.createdAt)}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-slate-500">
                  <Clock size={14} className="text-slate-400" />
                  {readingTime} min read
                </span>
                <span className="flex items-center gap-1.5 text-sm text-slate-500">
                  <Eye size={14} className="text-slate-400" />
                  {blog?.views?.toLocaleString()} views
                </span>
                <span className="flex items-center gap-1.5 text-sm text-slate-500">
                  <MessageCircle size={14} className="text-slate-400" />
                  {blog?._count?.comments} comments
                </span>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8">
                <div className="prose prose-slate prose-p:leading-8 prose-p:text-slate-700 max-w-none">
                  <p className="text-base leading-8 text-slate-700">{blog?.content}</p>
                </div>

                {/* Tags */}
                {(blog?.tags?.length ?? 0) > 0 && (
                  <div className="mt-8 border-t border-slate-100 pt-6">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
                      Tags
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {blog.tags.map((tag: string, index: number) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                        >
                          <Tag size={12} className="text-slate-400" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          </div>

          {/* ── Sidebar ── */}
          <aside className="space-y-4">

            {/* Author / Stats card */}
            <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
                Author
              </p>

              {/* Author avatar */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-700 shrink-0">
                  {(blog?.AuthorId as string)?.slice(0, 2)?.toUpperCase() ?? 'AU'}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{blog?.AuthorId}</p>
                  <p className="text-xs text-slate-500">Content Author</p>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
                  <p className="text-xl font-bold text-slate-800">{blog?.views?.toLocaleString()}</p>
                  <p className="mt-0.5 text-xs text-slate-500">Total views</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
                  <p className="text-xl font-bold text-slate-800">{blog?._count?.comments}</p>
                  <p className="mt-0.5 text-xs text-slate-500">Comments</p>
                </div>
              </div>
            </div>

            {/* Post info card */}
            <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
                Post info
              </p>

              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Post ID</p>
                  <p className="break-all font-mono text-xs text-slate-600 bg-slate-50 rounded-lg px-2.5 py-1.5">
                    {blog?.id}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Status</p>
                    <p className="text-sm font-medium text-slate-700">{blog?.status}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Featured</p>
                    <p className="text-sm font-medium text-slate-700">
                      {blog?.isFeature ? 'Yes' : 'No'}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Created</p>
                  <p className="text-sm text-slate-700">{formatDateTime(blog?.createdAt)}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Last updated</p>
                  <p className="text-sm text-slate-700">{formatDateTime(blog?.updatedAt)}</p>
                </div>
              </div>
            </div>

            {/* Reading time card */}
            <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 p-5 text-white shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={16} className="text-violet-200" />
                <p className="text-sm font-semibold text-violet-100">Reading time</p>
              </div>
              <p className="text-3xl font-bold">{readingTime} min</p>
              <p className="mt-1 text-sm text-violet-200">{wordCount.toLocaleString()} words</p>
            </div>
          </aside>

        </div>
      </div>
    </div>
  )
}

export default BlogPageId