export type Repo = {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  fork: boolean
  archived: boolean
  pushed_at: string
  topics?: string[]
}

/** Public, non-fork repositories, most recently updated first. Cached for an hour. */
export async function getRepos(username: string): Promise<Repo[]> {
  const headers: HeadersInit = { Accept: 'application/vnd.github+json' }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

  const res = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100`,
    { headers, next: { revalidate: 3600 } },
  )
  if (!res.ok) throw new Error(`GitHub API returned ${res.status}`)

  const repos = (await res.json()) as Repo[]
  return repos.filter((r) => !r.fork && !r.archived)
}
