import Link from 'next/link'

const nav = [
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/github', label: 'GitHub' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader({ name }: { name: string }) {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
        <Link href="/" className="font-semibold tracking-tight">
          {name}
        </Link>
        <nav className="flex gap-5 text-sm text-muted-foreground">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
