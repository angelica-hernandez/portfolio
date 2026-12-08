import Image from 'next/image'
import Link from 'next/link'

import { Badge } from '@workspace/ui/components/badge'
import { Card, CardDescription, CardHeader, CardTitle } from '@workspace/ui/components/card'

import type { Post } from '@/payload-types'
import { formatDate } from '@/lib/format'
import { mediaSrc } from '@/lib/media'

export function PostCard({ post }: { post: Post }) {
  const cover = typeof post.coverImage === 'object' ? post.coverImage : null
  const coverSrc = mediaSrc(cover?.url)

  return (
    <Link href={`/blog/${post.slug}`} className="block">
      <Card className="flex-row items-center gap-0 pr-6 transition-colors hover:bg-accent/50">
        <CardHeader className="min-w-0 flex-1">
          <p className="text-xs text-muted-foreground">{formatDate(post.publishedAt)}</p>
          <CardTitle>{post.title}</CardTitle>
          {post.excerpt && <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardHeader>
        {coverSrc && (
          <Image
            src={coverSrc}
            alt={cover?.alt ?? ''}
            width={128}
            height={128}
            sizes="(min-width: 640px) 112px, 80px"
            // next/image can't resize SVGs, so serve those as-is.
            unoptimized={cover?.mimeType === 'image/svg+xml'}
            className="size-20 shrink-0 rounded-lg object-cover sm:size-28"
          />
        )}
      </Card>
    </Link>
  )
}
