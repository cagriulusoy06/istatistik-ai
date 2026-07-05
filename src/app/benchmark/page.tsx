'use client'

import { useState } from 'react'
import { getModels } from '@/lib/data'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import BenchmarkChart from '@/components/BenchmarkChart'
import BenchmarkTable from '@/components/BenchmarkTable'
import { BarChart3, Table2 } from 'lucide-react'

const models = getModels()

export default function BenchmarkPage() {
  const [view, setView] = useState<'chart' | 'table'>('table')
  const [selectedModels, setSelectedModels] = useState<string[]>(
    models.filter(m => m.isFree).slice(0, 5).map(m => m.id)
  )

  const visibleModels = models.filter(m => selectedModels.includes(m.id))

  const toggleModel = (id: string) => {
    setSelectedModels(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Benchmark Karşılaştırmaları</h1>
        <p className="text-sm text-zinc-500 mt-1">Modelleri MMLU, HumanEval ve GSM8K gibi benchmarklarda karşılaştırın</p>
      </div>

      {/* Controls bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex gap-2">
          <Button
            variant={view === 'table' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setView('table')}
          >
            <Table2 className="h-4 w-4 mr-1.5" /> Tablo
          </Button>
          <Button
            variant={view === 'chart' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setView('chart')}
          >
            <BarChart3 className="h-4 w-4 mr-1.5" /> Grafik
          </Button>
        </div>
      </div>

      {/* Model selector chips */}
      <div className="flex flex-wrap gap-2 mb-8">
        {models.map(m => (
          <Badge
            key={m.id}
            variant={selectedModels.includes(m.id) ? 'purple' : 'outline'}
            className="cursor-pointer px-3 py-1.5 text-xs transition-all"
            onClick={() => toggleModel(m.id)}
          >
            {m.name}
          </Badge>
        ))}
      </div>

      {/* Content */}
      {view === 'chart' ? (
        <div className="rounded-2xl border border-[#1e1e3a] p-6 bg-[#0f0f2a]/40 backdrop-blur-sm">
          {visibleModels.length > 0 ? (
            <BenchmarkChart models={visibleModels} />
          ) : (
            <div className="text-center py-12 text-zinc-500">
              <BarChart3 className="h-8 w-8 mx-auto mb-2 opacity-50" />
              Karşılaştırmak için model seçin.
            </div>
          )}
        </div>
      ) : (
        <div className="bg-[#0f0f2a]/40 backdrop-blur-sm rounded-2xl border border-[#1e1e3a] p-6">
          <BenchmarkTable models={visibleModels.length > 0 ? visibleModels : models} />
        </div>
      )}
    </div>
  )
}
