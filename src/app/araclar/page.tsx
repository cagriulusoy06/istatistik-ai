'use client'

import { useState } from 'react'
import { getTools } from '@/lib/data'
import ToolCard from '@/components/ToolCard'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Search } from 'lucide-react'

const tools = getTools()
const categories = Array.from(new Set(tools.map(t => t.category)))

export default function ToolsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  const filtered = tools.filter(t => {
    if (search && !t.name.toLowerCase().includes(search.toLowerCase()) &&
        !t.description.toLowerCase().includes(search.toLowerCase())) return false
    if (category && t.category !== category) return false
    return true
  })

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Vibe Coding Araçları</h1>
        <p className="text-sm text-zinc-500 mt-1">Yapay zeka destekli kodlama araçlarını keşfedin</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input placeholder="Araç ara..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select
          value={category}
          onChange={e => setCategory(e.target.value)}
          placeholder="Kategori"
          options={categories.map(c => ({ value: c, label: c }))}
          className="w-full sm:w-36"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((tool, i) => (
          <div key={tool.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
            <ToolCard tool={tool} />
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 text-zinc-500">
            <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
            Aramanızla eşleşen araç bulunamadı.
          </div>
        )}
      </div>
    </div>
  )
}
