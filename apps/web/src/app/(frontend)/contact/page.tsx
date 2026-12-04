import type { Metadata } from 'next'

import { ContactForm } from './contact-form'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Contact</h1>
        <p className="text-muted-foreground">Have a question or want to work together? Send me a message.</p>
      </div>
      <ContactForm />
    </div>
  )
}
