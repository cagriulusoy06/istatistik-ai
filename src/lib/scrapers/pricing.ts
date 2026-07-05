export async function scrapePricing() {
  const providers = [
    { name: 'OpenAI', url: 'https://api.openai.com/v1/models' },
    { name: 'Anthropic', url: 'https://api.anthropic.com/v1/models' },
  ]

  const results = []

  for (const provider of providers) {
    try {
      const response = await fetch(provider.url)
      if (response.ok) {
        results.push({ provider: provider.name, status: 'ok' })
      }
    } catch (e) {
      results.push({ provider: provider.name, status: 'error' })
    }
  }

  return { success: true, providers: results }
}
