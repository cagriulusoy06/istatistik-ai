'use client'

import { useState } from 'react'
import { getModels, getCategories, getProviders } from '@/lib/data'
import ModelCard from '@/components/ModelCard'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Search, Filter } from 'lucide-react'

const models = getModels()
const categories = getCategories()
const providers = getProviders()

export default function ModelsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [provider, setProvider] = useState('')
  const [freeOnly, setFreeOnly] = useState(false)

  const filtered = models.filter(m => {
    if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false
    if (category && m.category !== category) return false
    if (provider && m.provider !== provider) return false
    if (freeOnly && !m.isFree) return false
    return true
  })

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Tüm Modeller</h1>
        <p className="text-sm text-zinc-500 mt-1">Ücretsiz ve ücretli AI modellerini keşfedin</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input placeholder="Model ara..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select
          value={category}
          onChange={e => setCategory(e.target.value)}
          placeholder="Kategori"
          options={categories.map(c => ({ value: c, label: c }))}
          className="w-full sm:w-36"
        />
        <Select
          value={provider}
          onChange={e => setProvider(e.target.value)}
          placeholder="Sağlayıcı"
          options={providers.map(p => ({ value: p, label: p }))}
          className="w-full sm:w-36"
        />
        <Badge
          variant={freeOnly ? 'green' : 'outline'}
          className="cursor-pointer h-10 px-4 flex items-center gap-1.5 text-xs whitespace-nowrap"
          onClick={() => setFreeOnly(!freeOnly)}
        >
          <Filter className="h-3.5 w-3.5" />
          {freeOnly ? 'Tümü' : 'Sadece Free'}
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((model, i) => (
          <div key={model.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
            <ModelCard model={model} index={i} />
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 text-zinc-500">
            <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
            Aramanızla eşleşen model bulunamadı.
          </div>
        )}
      </div>
    </div>
  )
}
