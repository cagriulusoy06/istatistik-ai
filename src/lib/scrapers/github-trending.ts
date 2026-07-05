export async function scrapeGitHubTrending() {
  const response = await fetch(
    'https://api.github.com/search/repositories?q=ai+coding+tool&sort=stars&order=desc&per_page=20',
    {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    }
  )

  if (!response.ok) throw new Error(`GitHub API error: ${response.status}`)

  const data = await response.json()
  return { success: true, count: data.items?.length ?? 0 }
}
