import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@workspace/ui/components/button'

import { PostCard } from '@/components/post-card'
import { mediaSrc } from '@/lib/media'
import { getPayloadClient, getSiteSettings } from '@/lib/payload'

export default async function HomePage() {
  const settings = await getSiteSettings()
  const hero = typeof settings.heroImage === 'object' ? settings.heroImage : null
  const heroSrc = hero?.mimeType === 'image/svg+xml' ? null : mediaSrc(hero?.url)
  const payload = await getPayloadClient()
  const { docs: posts } = await payload.find({
    collection: 'posts',
    where: { _status: { equals: 'published' } },
    sort: '-publishedAt',
    limit: 3,
  })

  return (
    <div className="space-y-16">
      <section
        className={
          heroSrc
            ? 'relative isolate overflow-hidden rounded-2xl px-8 py-20 text-white sm:px-12 sm:py-28'
            : 'pt-8'
        }
      >
        {heroSrc && (
          <>
            <Image
              src={heroSrc}
              alt=""
              fill
              priority
              sizes="(min-width: 896px) 896px, 100vw"
              className="-z-20 object-cover"
            />
            {/* Darkens the photo so the text and buttons stay readable on any image. */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/50 via-black/25 to-transparent" />
          </>
        )}
        <div className="space-y-5">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Hi, I&apos;m {settings.name}.</h1>
          {settings.tagline && (
            <p className={heroSrc ? 'max-w-2xl text-lg text-white/85' : 'max-w-2xl text-lg text-muted-foreground'}>
              {settings.tagline}
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <Button asChild className={heroSrc ? 'bg-white text-black hover:bg-white/90' : undefined}>
              <Link href="/about">About me</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className={heroSrc ? 'border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white' : undefined}
            >
              <Link href="/contact">Get in touch</Link>
            </Button>
          </div>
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
