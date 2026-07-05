export async function scrapeLMSYS() {
  const response = await fetch('https://chat.lmsys.org/api/leaderboard')

  if (!response.ok) throw new Error(`LMSYS API error: ${response.status}`)

  const data = await response.json()
  return { success: true, count: data.length }
}
