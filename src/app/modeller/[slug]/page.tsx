import { notFound } from 'next/navigation'
import { getModelById, getModels, getFreeTokens } from '@/lib/data'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import { ArrowLeft, Brain, ExternalLink, Zap, BarChart3, Coins } from 'lucide-react'
import Link from 'next/link'

export function generateStaticParams() {
  return getModels().map(m => ({ slug: m.id }))
}

export default async function ModelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const model = getModelById(slug)
  if (!model) notFound()

  const tokens = getFreeTokens().filter(t => t.modelId === model.id)

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/modeller"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-white transition-colors mb-8 group"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" /> Tüm Modeller
      </Link>

      <div className="flex items-start justify-between mb-8">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20">
            <Brain className="h-8 w-8 text-purple-400" />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-bold text-white">{model.name}</h1>
              {model.isFree && <Badge variant="green" className="text-sm px-3 py-1">Ücretsiz</Badge>}
            </div>
            <p className="text-zinc-400">{model.provider}</p>
          </div>
        </div>
        {model.websiteUrl && (
          <a
            href={model.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-purple-400 hover:text-purple-300 transition-colors"
          >
            Siteye Git <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { icon: Brain, label: 'Kategori', value: model.category, color: 'text-purple-400' },
          { icon: Zap, label: 'Parametre', value: model.parameters, color: 'text-amber-400' },
          { icon: BarChart3, label: 'Yayın Tarihi', value: formatDate(model.releaseDate), color: 'text-blue-400' },
        ].map((item, i) => (
          <Card key={i}>
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 rounded-xl bg-white/5 border border-[#1e1e3a] ${item.color}`}>
                <item.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider">{item.label}</p>
                <p className="text-sm font-medium text-white">{item.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mb-8">
        <CardContent className="p-6">
          <p className="text-sm text-zinc-300 leading-relaxed">{model.description}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {model.tags.map(tag => (
              <Badge key={tag} variant="muted" className="text-xs">{tag}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Benchmarks */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <BarChart3 className="h-4 w-4 text-amber-400" />
            </div>
            Benchmark Sonuçları
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {model.benchmarks.map(bm => (
              <div
                key={bm.name}
                className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-[#1e1e3a]"
              >
                <div>
                  <p className="font-medium text-white">{bm.name}</p>
                  <p className="text-xs text-zinc-500">{bm.source} · {formatDate(bm.date)}</p>
                </div>
                <span className="text-2xl font-bold text-purple-400">{bm.score}</span>
              </div>
            ))}
            {model.benchmarks.length === 0 && (
              <p className="text-sm text-zinc-500 text-center py-8">Henüz benchmark verisi bulunmuyor.</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Free Plan */}
      {tokens.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <Coins className="h-4 w-4 text-emerald-400" />
              </div>
              Ücretsiz Plan Detayları
            </CardTitle>
          </CardHeader>
          <CardContent>
            {tokens.map(t => (
              <div key={t.modelId} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-[#1e1e3a]">
                    <p className="text-[10px] text-zinc-500 mb-1 uppercase tracking-wider">Token / Kullanım</p>
                    <p className="text-sm font-medium text-emerald-400">{t.tokenAmount}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-[#1e1e3a]">
                    <p className="text-[10px] text-zinc-500 mb-1 uppercase tracking-wider">Rate Limit</p>
                    <p className="text-sm font-medium text-white">{t.rateLimit}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {t.features.map(f => (
                    <Badge key={f} variant="muted" className="text-xs">{f}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
