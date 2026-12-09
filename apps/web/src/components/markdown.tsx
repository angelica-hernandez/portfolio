import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

/**
 * Markdown is usually written with images next to the file (`./diagram.png`, `/diagram.png`, `images/diagram.png`).
 * Those images live in the Media collection on this site, so point any relative image path at the uploaded file
 * with the same name. Full URLs (https://...) and paths already under /api/ are left alone.
 */
export function resolveImageSrc(src: string | undefined): string | undefined {
  if (!src || /^[a-z][a-z0-9+.-]*:/i.test(src) || src.startsWith('//') || src.startsWith('/api/')) return src
  const filename = src.split(/[?#]/)[0].split('/').pop()
  return filename ? `/api/media/file/${encodeURIComponent(decodeURIComponent(filename))}` : src
}

/**
 * Renders a markdown blog post. remark-gfm adds GitHub-style tables, task lists and strikethrough.
 * Raw HTML in the markdown is not rendered, so pasted content can't inject scripts.
 */
export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        // Wide tables scroll sideways instead of breaking the page layout on phones.
        table: ({ node: _node, ...props }) => (
          <div className="overflow-x-auto">
            <table {...props} />
          </div>
        ),
        img: ({ node: _node, src, alt, ...props }) => (
          // eslint-disable-next-line @next/next/no-img-element -- markdown images have no known size, so next/image can't be used
          <img
            {...props}
            src={resolveImageSrc(typeof src === 'string' ? src : undefined)}
            alt={alt ?? ''}
            loading="lazy"
            className="rounded-lg"
          />
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  )
}
