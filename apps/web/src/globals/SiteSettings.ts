import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: { read: () => true },
  fields: [
    { name: 'name', type: 'text', required: true, defaultValue: 'Your Name' },
    {
      name: 'tagline',
      type: 'text',
      defaultValue: 'Developer. Writer. Builder of things on the web.',
    },
    {
      name: 'heroImage',
      label: 'Hero background image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Shown behind your name and buttons on the home page. A wide photo (at least 1600px across) works best. Use JPG or PNG, not SVG.',
      },
    },
    {
      name: 'githubUsername',
      type: 'text',
      admin: { description: 'Used to list your public repositories on the GitHub page.' },
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
