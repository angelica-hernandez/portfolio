'use client'

import { useActionState } from 'react'

import { Button } from '@workspace/ui/components/button'
import { Input } from '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import { Textarea } from '@workspace/ui/components/textarea'

import { sendMessage, type ContactState } from './actions'

const initial: ContactState = { status: 'idle' }

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial)

  if (state.status === 'success') {
    return (
      <p className="rounded-lg border p-6" role="status">
        Thanks! Your message was sent. I&apos;ll get back to you soon.
      </p>
    )
  }

  return (
    <form action={action} className="max-w-xl space-y-5" noValidate>
      <Field id="name" label="Name" error={state.errors?.name}>
        <Input id="name" name="name" autoComplete="name" required aria-invalid={!!state.errors?.name} />
      </Field>
      <Field id="email" label="Email" error={state.errors?.email}>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={!!state.errors?.email}
        />
      </Field>
      <Field id="message" label="Message" error={state.errors?.message}>
        <Textarea id="message" name="message" rows={6} required aria-invalid={!!state.errors?.message} />
      </Field>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {state.message && <p className="text-sm text-destructive">{state.message}</p>}

      <Button type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  )
}

function Field(props: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={props.id}>{props.label}</Label>
      {props.children}
      {props.error && <p className="text-sm text-destructive">{props.error}</p>}
    </div>
  )
}
