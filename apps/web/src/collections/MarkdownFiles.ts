import { APIError, type CollectionConfig } from 'payload'

const MARKDOWN_EXT = /\.(md|markdown|mdown|txt)$/i

/** Uploaded .md files. The file's text is saved in `text`, so posts can render it without reading the file. */
export const MarkdownFiles: CollectionConfig = {
  slug: 'markdown-files',
  labels: { singular: 'Markdown file', plural: 'Markdown files' },
  admin: { useAsTitle: 'filename', group: 'Content' },
  access: { read: ({ req: { user } }) => Boolean(user) },
  upload: true,
  fields: [
    {
      name: 'text',
      type: 'textarea',
      admin: { readOnly: true, description: 'Filled in from the uploaded file.' },
    },
  ],
  hooks: {
    beforeValidate: [
      ({ data, req }) => {
        const file = req.file
        if (!file) return data
        if (!MARKDOWN_EXT.test(file.name)) {
          throw new APIError('Please upload a markdown file (.md).', 400, undefined, true)
        }
        return { ...data, text: file.data.toString('utf8') }
      },
    ],
  },
}
