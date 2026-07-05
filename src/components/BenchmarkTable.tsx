'use client'

import { useState } from 'react'
import { AIModel } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, ArrowUpDown } from 'lucide-react'

export default function BenchmarkTable({ models }: { models: AIModel[] }) {
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<string>('')

  const benchmarkNames = Array.from(
    new Set(models.flatMap(m => m.benchmarks.map(b => b.name)))
  )

  const filtered = models
    .filter(m => m.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (!sortBy) return 0
      const aScore = a.benchmarks.find(bm => bm.name === sortBy)?.score ?? 0
      const bScore = b.benchmarks.find(bm => bm.name === sortBy)?.score ?? 0
      return bScore - aScore
    })

  return (
    <div>
      <div className="relative mb-4 max-w-xs">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <Input placeholder="Model ara..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#1e1e3a]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#1e1e3a] bg-[#0f0f2a]">
              <th className="px-5 py-4 text-left font-medium text-zinc-300">Model</th>
              <th className="px-5 py-4 text-left font-medium text-zinc-300">Sağlayıcı</th>
              {benchmarkNames.map(name => (
                <th
                  key={name}
                  className="px-5 py-4 text-right font-medium text-zinc-300 cursor-pointer hover:text-purple-400 transition-colors"
                  onClick={() => setSortBy(name)}
                >
                  <span className="inline-flex items-center gap-1">
                    {name}
                    <ArrowUpDown className={`h-3 w-3 ${sortBy === name ? 'text-purple-400' : ''}`} />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((model, i) => (
              <tr
                key={model.id}
                className={`border-b border-[#1e1e3a] transition-colors hover:bg-white/[0.02] ${i % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.02]'}`}
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-white">{model.name}</span>
                    {model.isFree && <Badge variant="green" className="text-[10px]">Free</Badge>}
                  </div>
                </td>
                <td className="px-5 py-4 text-zinc-400">{model.provider}</td>
                {benchmarkNames.map(name => {
                  const score = model.benchmarks.find(b => b.name === name)
                  return (
                    <td key={name} className="px-5 py-4 text-right font-mono text-zinc-300">
                      {score !== undefined ? (
                        <span className={score.score >= 85 ? 'text-emerald-400' : score.score >= 70 ? 'text-amber-400' : 'text-zinc-400'}>
                          {score.score}
                        </span>
                      ) : (
                        <span className="text-zinc-600">-</span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
