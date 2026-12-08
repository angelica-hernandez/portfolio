import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'

import { Badge } from '@workspace/ui/components/badge'

import { Markdown } from '@/components/markdown'
import { formatDate } from '@/lib/format'
import { mediaSrc } from '@/lib/media'
import { getPayloadClient } from '@/lib/payload'

type Props = { params: Promise<{ slug: string }> }

const getPost = cache(async (slug: string) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug }, _status: { equals: 'published' } },
    limit: 1,
    depth: 1,
  })
  return docs[0] ?? null
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)
  return post ? { title: post.title, description: post.excerpt ?? undefined } : {}
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug)
  if (!post) notFound()

  const cover = typeof post.coverImage === 'object' ? post.coverImage : null
  const coverSrc = mediaSrc(cover?.url)

  return (
    <article className="space-y-8">
      <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">
        ← All posts
      </Link>
      <header className="space-y-3">
        <p className="text-sm text-muted-foreground">{formatDate(post.publishedAt)}</p>
        <h1 className="text-4xl font-bold tracking-tight">{post.title}</h1>
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </header>
      {coverSrc && (
        <Image
          src={coverSrc}
          alt={cover?.alt ?? ''}
          width={cover?.width ?? 1200}
          height={cover?.height ?? 630}
          className="w-full rounded-xl object-cover"
          priority
        />
      )}
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        {post.contentType === 'markdown' ? (
          <Markdown>{post.markdown ?? ''}</Markdown>
        ) : (
          post.content && <RichText data={post.content} />
        )}
      </div>
    </article>
  )
}
