import { Star } from 'lucide-react'
import type { Metadata } from 'next'

import { Badge } from '@workspace/ui/components/badge'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@workspace/ui/components/card'

import { getRepos, type Repo } from '@/lib/github'
import { getSiteSettings } from '@/lib/payload'

export const metadata: Metadata = { title: 'GitHub' }

export default async function GitHubPage() {
  const settings = await getSiteSettings()
  const username = settings.githubUsername || process.env.GITHUB_USERNAME

  if (!username) {
    return <p className="text-muted-foreground">Set your GitHub username in Site Settings in the admin panel.</p>
  }

  let repos: Repo[] = []
  let failed = false
  try {
    repos = await getRepos(username)
  } catch {
    failed = true
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">GitHub</h1>
        <p className="text-muted-foreground">
          Public projects from{' '}
          <a href={`https://github.com/${username}`} className="underline underline-offset-4 hover:text-foreground">
            github.com/{username}
          </a>
        </p>
      </div>

      {failed && <p className="text-destructive">Couldn&apos;t reach GitHub right now. Try again in a minute.</p>}
      {!failed && repos.length === 0 && <p className="text-muted-foreground">No public repositories yet.</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        {repos.map((repo) => (
          <a key={repo.id} href={repo.html_url} className="block">
            <Card className="h-full transition-colors hover:bg-accent/50">
              <CardHeader>
                <CardTitle>{repo.name}</CardTitle>
                <CardDescription>{repo.description || 'No description.'}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto flex items-center gap-3 text-sm text-muted-foreground">
                {repo.language && <Badge variant="secondary">{repo.language}</Badge>}
                <span className="flex items-center gap-1">
                  <Star className="size-3.5" /> {repo.stargazers_count}
                </span>
              </CardFooter>
            </Card>
          </a>
        ))}
      </div>
    </div>
  )
}
