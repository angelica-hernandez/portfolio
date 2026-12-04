import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

/** One Payload client per request. */
export const getPayloadClient = cache(() => getPayload({ config }))

export const getSiteSettings = cache(async () => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings' })
})
