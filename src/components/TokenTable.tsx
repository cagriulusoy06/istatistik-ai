'use client'

import { useState } from 'react'
import { FreeToken } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, Coins } from 'lucide-react'

export default function TokenTable({ tokens }: { tokens: FreeToken[] }) {
  const [search, setSearch] = useState('')

  const filtered = tokens.filter(t =>
    t.modelName.toLowerCase().includes(search.toLowerCase()) ||
    t.provider.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="relative mb-6 max-w-xs">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <Input placeholder="Model veya sağlayıcı ara..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
      </div>

      <div className="grid gap-4">
        {filtered.map((token, i) => (
          <div
            key={token.modelId}
            className="rounded-2xl border border-[#1e1e3a] bg-[#0f0f2a]/60 backdrop-blur-sm p-5 hover:border-purple-500/20 transition-all duration-200"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <Coins className="h-4 w-4 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{token.modelName}</h3>
                  <p className="text-xs text-zinc-500">{token.provider}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-[#1e1e3a]">
                <p className="text-[10px] text-zinc-500 mb-1 font-medium uppercase tracking-wider">Token Miktarı</p>
                <p className="text-sm font-medium text-emerald-400">{token.tokenAmount}</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-[#1e1e3a]">
                <p className="text-[10px] text-zinc-500 mb-1 font-medium uppercase tracking-wider">Rate Limit</p>
                <p className="text-sm font-medium text-zinc-300">{token.rateLimit}</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-[#1e1e3a]">
                <p className="text-[10px] text-zinc-500 mb-1 font-medium uppercase tracking-wider">Özellikler</p>
                <div className="flex flex-wrap gap-1">
                  {token.features.map(f => (
                    <Badge key={f} variant="muted" className="text-[10px]">{f}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
