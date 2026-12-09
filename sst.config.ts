/// <reference path="./.sst/platform/config.d.ts" />

/**
 * AWS deployment. `pnpm run deploy` creates:
 *  - the Next.js + Payload site on Lambda behind CloudFront
 *  - an S3 bucket for images uploaded in /admin
 * The database is MongoDB Atlas; its connection string is stored as an SST secret.
 */
export default $config({
  app(input) {
    return {
      name: 'portfolio',
      home: 'aws',
      removal: input?.stage === 'production' ? 'retain' : 'remove',
      protect: input?.stage === 'production',
      providers: { aws: { region: 'us-east-1' } },
    }
  },
  async run() {
    // Set these once per stage, e.g.:  pnpm sst secret set DatabaseUrl "mongodb+srv://..." --stage production
    const databaseUrl = new sst.Secret('DatabaseUrl')
    const payloadSecret = new sst.Secret('PayloadSecret')
    const githubToken = new sst.Secret('GithubToken', '')

    const media = new sst.aws.Bucket('Media')

    const isProduction = $app.stage === 'production'
    const domain = 'angelicathecoder.com'

    const web = new sst.aws.Nextjs('Web', {
      path: 'apps/web',
      link: [media],
      // The domain must be registered in Route 53 (same AWS account) before deploying production.
      domain: isProduction ? { name: domain, redirects: [`www.${domain}`] } : undefined,
      server: {
        memory: '2048 MB',
        // sharp (image resizing for uploads) has native code, so ship it as a real package instead of bundling it.
        install: ['sharp'],
      },
      environment: {
        NEXT_PUBLIC_SERVER_URL: isProduction ? `https://${domain}` : '',
        DATABASE_URL: databaseUrl.value,
        PAYLOAD_SECRET: payloadSecret.value,
        GITHUB_TOKEN: githubToken.value,
        GITHUB_USERNAME: 'angelica-hernandez',
        S3_BUCKET: media.name,
      },
    })

    return { url: web.url, bucket: media.name }
  },
})
