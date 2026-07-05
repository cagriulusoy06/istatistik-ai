export async function scrapeHuggingFace() {
  const response = await fetch(
    'https://huggingface.co/api/models?sort=created&direction=-1&limit=50'
  )

  if (!response.ok) throw new Error(`HuggingFace API error: ${response.status}`)

  const data = await response.json()
  return { success: true, count: data.length }
}
