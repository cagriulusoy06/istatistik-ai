import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StrongestModel as StrongestModelType } from '@/lib/types'
import { Trophy, Zap, Sparkles } from 'lucide-react'

export default function StrongestModel({ data }: { data: StrongestModelType }) {
  return (
    <div className="relative">
      {/* Background glow */}
      <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/20 via-amber-500/10 to-purple-600/20 rounded-3xl blur-3xl animate-pulse-glow" />

      <Card className="relative overflow-hidden border-amber-500/20 bg-gradient-to-br from-[#1a0a2e] via-[#0f0f2a] to-[#0a0a1a]">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full blur-3xl" />

        <CardContent className="p-6 sm:p-8 relative">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <Trophy className="h-5 w-5 text-amber-400" />
            </div>
            <span className="text-sm font-medium text-amber-400/80 tracking-wider uppercase">
              Bugünün En Güçlü Ücretsiz Modeli
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  {data.model.name}
                </h2>
                <Badge variant="green" className="text-sm px-3 py-1">Ücretsiz</Badge>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-400">
                <span>{data.model.provider}</span>
                <span className="w-1 h-1 rounded-full bg-zinc-600" />
                <span>{data.model.parameters}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white/5 rounded-2xl px-6 py-4 border border-[#2a2a4a] backdrop-blur-sm">
              <Zap className="h-6 w-6 text-amber-400" />
              <div>
                <p className="text-2xl font-bold text-amber-300">{data.score}</p>
                <p className="text-xs text-zinc-400">{data.benchmarkName} Skoru</p>
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-6 pt-6 border-t border-[#1e1e3a] flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-400" />
              <span className="text-zinc-400">Toplam <strong className="text-white">{data.model.benchmarks.length}</strong> benchmark</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
