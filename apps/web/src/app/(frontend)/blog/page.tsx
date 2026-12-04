import type { Metadata } from 'next'

import { PostCard } from '@/components/post-card'
import { getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'Blog' }

export default async function BlogPage() {
  const payload = await getPayloadClient()
  const { docs: posts } = await payload.find({
    collection: 'posts',
    where: { _status: { equals: 'published' } },
    sort: '-publishedAt',
    limit: 100,
  })

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
      {posts.length > 0 ? (
        <div className="grid gap-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground">No posts yet.</p>
      )}
    </div>
  )
}
