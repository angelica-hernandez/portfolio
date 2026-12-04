import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'

import { Badge } from '@workspace/ui/components/badge'

import { mediaSrc } from '@/lib/media'
import { getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'About' }

export default async function AboutPage() {
  const payload = await getPayloadClient()
  const about = await payload.findGlobal({ slug: 'about', depth: 1 })
  const photo = typeof about.photo === 'object' ? about.photo : null
  const photoSrc = mediaSrc(photo?.url)

  return (
    <article className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">{about.heading || 'About me'}</h1>
      <div className="flex flex-col gap-8 sm:flex-row">
        {photoSrc && (
          <Image
            src={photoSrc}
            alt={photo?.alt ?? ''}
            width={200}
            height={200}
            className="size-48 shrink-0 rounded-xl object-cover"
            loading="eager"
          />
        )}
        <div className="prose prose-neutral dark:prose-invert">
          {about.bio ? <RichText data={about.bio} /> : <p>Add your bio under Globals → About in the admin panel.</p>}
        </div>
      </div>
      {about.skills && about.skills.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {about.skills.map((skill) => (
              <Badge key={skill} variant="outline">
                {skill}
              </Badge>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
