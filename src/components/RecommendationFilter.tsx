'use client'

import { useState } from 'react'
import { AIModel, VibeCodingTool } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { recommendModels, recommendTools } from '@/lib/data'
import { Brain, Code, Wand2, RotateCcw } from 'lucide-react'

const categories = [
  { value: 'chat', label: 'Sohbet' },
  { value: 'code', label: 'Kod' },
  { value: 'image', label: 'Görsel' },
  { value: 'video', label: 'Video' },
  { value: 'audio', label: 'Ses' },
]

const taskTypes = [
  { value: 'coding', label: 'Kod Yazma' },
  { value: 'writing', label: 'İçerik Üretimi' },
  { value: 'analysis', label: 'Analiz' },
  { value: 'creative', label: 'Yaratıcı İşler' },
]

const toolCategories = [
  { value: 'ide', label: 'IDE' },
  { value: 'cli', label: 'CLI' },
  { value: 'web', label: 'Web' },
  { value: 'extension', label: 'Eklenti' },
  { value: 'platform', label: 'Platform' },
]

const platforms = [
  { value: 'windows', label: 'Windows' },
  { value: 'mac', label: 'macOS' },
  { value: 'linux', label: 'Linux' },
  { value: 'web', label: 'Web' },
]

export default function RecommendationFilter() {
  const [activeTab, setActiveTab] = useState<'models' | 'tools'>('models')
  const [selectedCategory, setSelectedCategory] = useState<string[]>([])
  const [selectedTask, setSelectedTask] = useState<string[]>([])
  const [selectedPlatform, setSelectedPlatform] = useState<string[]>([])
  const [selectedToolCategories, setSelectedToolCategories] = useState<string[]>([])
  const [freeOnly, setFreeOnly] = useState(false)
  const [results, setResults] = useState<{ models: AIModel[]; tools: VibeCodingTool[] }>({
    models: [], tools: []
  })
  const [hasSearched, setHasSearched] = useState(false)

  const toggleArray = (arr: string[], setter: (v: string[]) => void, val: string) => {
    setter(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val])
  }

  const handleSearch = () => {
    if (activeTab === 'models') {
      const models = recommendModels({
        category: selectedCategory.length > 0 ? selectedCategory : undefined,
        taskType: selectedTask.length > 0 ? selectedTask : undefined,
        isFree: freeOnly || undefined,
      })
      setResults(prev => ({ ...prev, models }))
    } else {
      const tools = recommendTools({
        category: selectedToolCategories.length > 0 ? selectedToolCategories : undefined,
        platform: selectedPlatform.length > 0 ? selectedPlatform : undefined,
        isFree: freeOnly || undefined,
      })
      setResults(prev => ({ ...prev, tools }))
    }
    setHasSearched(true)
  }

  const resetFilters = () => {
    setSelectedCategory([])
    setSelectedTask([])
    setSelectedPlatform([])
    setSelectedToolCategories([])
    setFreeOnly(false)
    setResults({ models: [], tools: [] })
    setHasSearched(false)
  }

  return (
    <div className="space-y-8">
      {/* Tab Switcher */}
      <div className="flex gap-2 p-1.5 bg-[#0f0f2a] border border-[#1e1e3a] rounded-2xl w-fit">
        <button
          onClick={() => setActiveTab('models')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
            activeTab === 'models'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Brain className="h-4 w-4" /> Modeller
        </button>
        <button
          onClick={() => setActiveTab('tools')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
            activeTab === 'tools'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Code className="h-4 w-4" /> Araçlar
        </button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-5">
            {activeTab === 'models' ? (
              <>
                <div>
                  <p className="text-sm font-medium text-zinc-300 mb-3">Kategori</p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                      <Badge
                        key={cat.value}
                        variant={selectedCategory.includes(cat.value) ? 'purple' : 'outline'}
                        className="cursor-pointer px-3 py-1.5 text-xs"
                        onClick={() => toggleArray(selectedCategory, setSelectedCategory, cat.value)}
                      >
                        {cat.label}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-300 mb-3">Görev Türü</p>
                  <div className="flex flex-wrap gap-2">
                    {taskTypes.map(task => (
                      <Badge
                        key={task.value}
                        variant={selectedTask.includes(task.value) ? 'purple' : 'outline'}
                        className="cursor-pointer px-3 py-1.5 text-xs"
                        onClick={() => toggleArray(selectedTask, setSelectedTask, task.value)}
                      >
                        {task.label}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-sm font-medium text-zinc-300 mb-3">Araç Türü</p>
                  <div className="flex flex-wrap gap-2">
                    {toolCategories.map(cat => (
                      <Badge
                        key={cat.value}
                        variant={selectedToolCategories.includes(cat.value) ? 'purple' : 'outline'}
                        className="cursor-pointer px-3 py-1.5 text-xs"
                        onClick={() => toggleArray(selectedToolCategories, setSelectedToolCategories, cat.value)}
                      >
                        {cat.label}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-300 mb-3">Platform</p>
                  <div className="flex flex-wrap gap-2">
                    {platforms.map(p => (
                      <Badge
                        key={p.value}
                        variant={selectedPlatform.includes(p.value) ? 'purple' : 'outline'}
                        className="cursor-pointer px-3 py-1.5 text-xs"
                        onClick={() => toggleArray(selectedPlatform, setSelectedPlatform, p.value)}
                      >
                        {p.label}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="flex items-center gap-2">
              <Badge
                variant={freeOnly ? 'green' : 'outline'}
                className="cursor-pointer px-3 py-1.5 text-xs"
                onClick={() => setFreeOnly(!freeOnly)}
              >
                {freeOnly ? '✓' : ''} Sadece Ücretsiz
              </Badge>
            </div>

            <div className="flex gap-3 pt-2">
              <Button onClick={handleSearch} variant="primary" size="lg" className="flex-1">
                <Wand2 className="h-4 w-4 mr-2" /> Önerileri Getir
              </Button>
              {hasSearched && (
                <Button onClick={resetFilters} variant="ghost" size="icon">
                  <RotateCcw className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {hasSearched && (
        <div className="space-y-5 animate-fade-in-up">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-purple-400" />
            {activeTab === 'models'
              ? `Önerilen Modeller (${results.models.length})`
              : `Önerilen Araçlar (${results.tools.length})`}
          </h2>

          {activeTab === 'models' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.models.map((model, i) => (
                <Card key={model.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Brain className="h-4 w-4 text-purple-400" />
                        <h3 className="font-semibold text-white">{model.name}</h3>
                      </div>
                      {model.isFree && <Badge variant="green" className="text-[10px]">Free</Badge>}
                    </div>
                    <p className="text-xs text-zinc-500 mb-1">{model.provider}</p>
                    <p className="text-xs text-zinc-400 line-clamp-2 mb-3">{model.description}</p>
                    <div className="flex gap-1">
                      <Badge variant="muted" className="text-[10px]">{model.category}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {results.models.length === 0 && (
                <div className="col-span-2 text-center py-12 text-zinc-500">
                  <Brain className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  Seçimlerinize uygun model bulunamadı.
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.tools.map((tool, i) => (
                <Card key={tool.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Code className="h-4 w-4 text-blue-400" />
                      <h3 className="font-semibold text-white">{tool.name}</h3>
                    </div>
                    <p className="text-xs text-zinc-400 line-clamp-2 mb-3">{tool.description}</p>
                    <div className="flex gap-1 flex-wrap">
                      {tool.platform.map(p => (
                        <Badge key={p} variant="muted" className="text-[10px]">{p}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
              {results.tools.length === 0 && (
                <div className="col-span-2 text-center py-12 text-zinc-500">
                  <Code className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  Seçimlerinize uygun araç bulunamadı.
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
