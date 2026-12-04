import Link from 'next/link'

import { Button } from '@workspace/ui/components/button'

import { PostCard } from '@/components/post-card'
import { getPayloadClient, getSiteSettings } from '@/lib/payload'

export default async function HomePage() {
  const settings = await getSiteSettings()
  const payload = await getPayloadClient()
  const { docs: posts } = await payload.find({
    collection: 'posts',
    where: { _status: { equals: 'published' } },
    sort: '-publishedAt',
    limit: 3,
  })

  return (
    <div className="space-y-16">
      <section className="space-y-5 pt-8">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Hi, I&apos;m {settings.name}.</h1>
        {settings.tagline && <p className="max-w-2xl text-lg text-muted-foreground">{settings.tagline}</p>}
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/contact">Get in touch</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/github">See my projects</Link>
          </Button>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Latest posts</h2>
          <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">
            All posts →
          </Link>
        </div>
        {posts.length > 0 ? (
          <div className="grid gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No posts yet. Write your first one in the admin panel.</p>
        )}
      </section>
    </div>
  )
}
