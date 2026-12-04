import Link from 'next/link'

import { Badge } from '@workspace/ui/components/badge'
import { Card, CardDescription, CardHeader, CardTitle } from '@workspace/ui/components/card'

import type { Post } from '@/payload-types'
import { formatDate } from '@/lib/format'

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="block">
      <Card className="transition-colors hover:bg-accent/50">
        <CardHeader>
          <p className="text-xs text-muted-foreground">{formatDate(post.publishedAt)}</p>
          <CardTitle>{post.title}</CardTitle>
          {post.excerpt && <CardDescription>{post.excerpt}</CardDescription>}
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
      </Card>
    </Link>
  )
}
