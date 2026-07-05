import { getNewModels, getNewTools, getStrongestFreeModel, getModels } from '@/lib/data'
import ModelCard from '@/components/ModelCard'
import ToolCard from '@/components/ToolCard'
import StrongestModel from '@/components/StrongestModel'
import { Card, CardContent } from '@/components/ui/card'
import { Brain, Sparkles, TrendingUp, Code, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const strongest = getStrongestFreeModel()
  const newModels = getNewModels(30)
  const newTools = getNewTools(90)
  const allModels = getModels()
  const freeModels = allModels.filter(m => m.isFree)

  const stats = [
    { label: 'Toplam Model', value: allModels.length, icon: Brain, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
    { label: 'Ücretsiz Model', value: freeModels.length, icon: Sparkles, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    { label: 'Yeni Eklenen', value: newModels.length, icon: TrendingUp, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
    { label: 'Vibe Araçları', value: newTools.length, icon: Code, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* Hero Section */}
      <section className="pt-4">
        <StrongestModel data={strongest} />
      </section>

      {/* Stats Grid */}
      <section>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(stat => (
            <Card key={stat.label} className="hover:border-white/10 transition-all">
              <CardContent className="p-5 flex items-center gap-4">
                <div className={`p-3 rounded-xl ${stat.bg} ${stat.border} border`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-zinc-500">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* New Models */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">Yeni Çıkan Modeller</h2>
            <p className="text-sm text-zinc-500 mt-1">Son 30 günde eklenen AI modelleri</p>
          </div>
          <Link
            href="/modeller"
            className="hidden sm:inline-flex items-center gap-1 text-sm text-purple-400 hover:text-purple-300 transition-colors"
          >
            Tümünü Gör <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {newModels.slice(0, 8).map((model, i) => (
            <div key={model.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
              <ModelCard model={model} index={i} />
            </div>
          ))}
          {newModels.length === 0 && (
            <div className="col-span-full text-center py-12 text-zinc-500">Son 30 günde yeni model eklenmemiş.</div>
          )}
        </div>
      </section>

      {/* New Tools */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">Yeni Vibe Coding Araçları</h2>
            <p className="text-sm text-zinc-500 mt-1">Son 90 günde çıkan yapay zeka kodlama araçları</p>
          </div>
          <Link
            href="/araclar"
            className="hidden sm:inline-flex items-center gap-1 text-sm text-purple-400 hover:text-purple-300 transition-colors"
          >
            Tümünü Gör <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {newTools.slice(0, 6).map((tool, i) => (
            <div key={tool.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <ToolCard tool={tool} />
            </div>
          ))}
          {newTools.length === 0 && (
            <div className="col-span-full text-center py-12 text-zinc-500">Son 90 günde yeni araç eklenmemiş.</div>
          )}
        </div>
      </section>
    </div>
  )
}
