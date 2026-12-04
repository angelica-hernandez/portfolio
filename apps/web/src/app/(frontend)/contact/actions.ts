'use server'

import { getPayloadClient } from '@/lib/payload'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<'name' | 'email' | 'message', string>>
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Hidden "website" field: people never fill it in, spam bots usually do.
  if (formData.get('website')) return { status: 'success' }

  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  const errors: ContactState['errors'] = {}
  if (!name) errors.name = 'Please enter your name.'
  if (!EMAIL.test(email)) errors.email = 'Please enter a valid email address.'
  if (message.length < 10) errors.message = 'Please write at least 10 characters.'
  if (name.length > 200 || message.length > 5000) errors.message = 'That message is too long.'
  if (Object.keys(errors).length > 0) return { status: 'error', errors }

  try {
    const payload = await getPayloadClient()
    // The collection blocks public creates, so this server-side call bypasses access control on purpose.
    await payload.create({
      collection: 'contact-submissions',
      data: { name, email, message },
      overrideAccess: true,
    })
    return { status: 'success' }
  } catch (err) {
    console.error('Contact form failed', err)
    return { status: 'error', message: 'Something went wrong. Please try again.' }
  }
}
