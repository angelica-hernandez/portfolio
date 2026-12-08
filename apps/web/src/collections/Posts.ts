import type { CollectionConfig } from 'payload'

import { slugField } from '../fields/slug'

const isMarkdown = (data: { contentType?: string } | undefined) => data?.contentType === 'markdown'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'contentType', 'publishedAt', '_status'],
  },
  versions: { drafts: true },
  access: {
    // Visitors only see published posts; logged-in admins see drafts too.
    read: ({ req: { user } }) => (user ? true : { _status: { equals: 'published' } }),
  },
  hooks: {
    beforeValidate: [
      // When a new .md file is attached, copy its text into the markdown field.
      async ({ data, originalDoc, req }) => {
        if (!data || !isMarkdown(data)) return data
        const fileId = typeof data.markdownFile === 'object' ? data.markdownFile?.id : data.markdownFile
        const previousId =
          typeof originalDoc?.markdownFile === 'object' ? originalDoc?.markdownFile?.id : originalDoc?.markdownFile
        if (!fileId || fileId === previousId) return data

        const file = await req.payload.findByID({ collection: 'markdown-files', id: fileId, req, depth: 0 })
        return { ...data, markdown: file.text ?? '' }
      },
    ],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'excerpt', type: 'textarea', admin: { description: 'Short summary shown on the blog list.' } },
    { name: 'coverImage', type: 'upload', relationTo: 'media' },
    {
      name: 'contentType',
      label: 'Write with',
      type: 'radio',
      defaultValue: 'editor',
      options: [
        { label: 'Editor', value: 'editor' },
        { label: 'Markdown', value: 'markdown' },
      ],
      admin: { layout: 'horizontal' },
    },
    {
      name: 'content',
      type: 'richText',
      admin: { condition: (data) => !isMarkdown(data) },
      validate: (value: unknown, { siblingData }: { siblingData: { contentType?: string } }) =>
        isMarkdown(siblingData) || Boolean(value) || 'Write the post, or switch to Markdown.',
    },
    {
      name: 'markdownFile',
      label: 'Upload a .md file',
      type: 'upload',
      relationTo: 'markdown-files',
      admin: {
        condition: (data) => isMarkdown(data),
        description: 'Uploading a file replaces the markdown below with the file’s text.',
      },
    },
    {
      name: 'markdown',
      type: 'code',
      admin: {
        language: 'markdown',
        condition: (data) => isMarkdown(data),
        description: 'Or paste markdown here. Tables use | Column | Column | syntax.',
      },
      validate: (value: unknown, { siblingData }: { siblingData: { contentType?: string } }) =>
        !isMarkdown(siblingData) ||
        (typeof value === 'string' && value.trim().length > 0) ||
        'Paste markdown or upload a .md file.',
    },
    {
      name: 'tags',
      type: 'text',
      hasMany: true,
    },
    slugField(),
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar' },
      hooks: {
        beforeChange: [
          ({ value, siblingData }) =>
            value ?? (siblingData._status === 'published' ? new Date().toISOString() : value),
        ],
      },
    },
  ],
}
