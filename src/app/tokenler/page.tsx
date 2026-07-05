import TokenTable from '@/components/TokenTable'
import { getFreeTokens } from '@/lib/data'

export default function TokensPage() {
  const tokens = getFreeTokens()

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Free Plan & Token Bilgileri</h1>
        <p className="text-sm text-zinc-500 mt-1">Her modelin ücretsiz katmanda sunduğu token miktarları ve kullanım limitleri</p>
      </div>

      <TokenTable tokens={tokens} />
    </div>
  )
}
