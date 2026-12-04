import type { Metadata } from 'next'
import React from 'react'

import '@workspace/ui/globals.css'

import { SiteHeader } from '@/components/site-header'
import { getSiteSettings } from '@/lib/payload'

// Pages read from the database on each request, so the build never needs a database connection.
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  return {
    title: { default: settings.name, template: `%s · ${settings.name}` },
    description: settings.tagline ?? undefined,
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings()

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <SiteHeader name={settings.name} />
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">{children}</main>
        <footer className="border-t">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-muted-foreground">
            <span>
              © {new Date().getFullYear()} {settings.name}
            </span>
            <div className="flex gap-4">
              {settings.socialLinks?.map((link) => (
                <a key={link.id ?? link.url} href={link.url} className="hover:text-foreground">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
