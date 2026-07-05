import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AIModel } from '@/lib/types'
import { timeAgo } from '@/lib/utils'
import { Brain, Zap, Sparkles, ChevronRight } from 'lucide-react'

export default function ModelCard({ model, index = 0 }: { model: AIModel; index?: number }) {
  const avgScore = model.benchmarks.length
    ? (model.benchmarks.reduce((s, b) => s + b.score, 0) / model.benchmarks.length).toFixed(1)
    : null

  return (
    <Link href={`/modeller/${model.id}`}>
      <Card
        className="group h-full hover:border-purple-500/30 transition-all duration-300"
        style={{ animationDelay: `${index * 100}ms` }}
      >
        <CardContent className="p-5 flex flex-col h-full">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20">
                <Brain className="h-4 w-4 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-white group-hover:text-purple-300 transition-colors">
                  {model.name}
                </h3>
                <p className="text-xs text-zinc-500">{model.provider}</p>
              </div>
            </div>
            {model.isFree && (
              <Badge variant="green" className="text-[10px] px-2 py-0.5">Ücretsiz</Badge>
            )}
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2 mb-4 flex-1">
            {model.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {model.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="muted" className="text-[10px]">{tag}</Badge>
            ))}
            <Badge variant="outline" className="text-[10px]">{model.category}</Badge>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#1e1e3a]">
            <div className="flex items-center gap-3 text-xs text-zinc-500">
              {avgScore && (
                <span className="flex items-center gap-1">
                  <Zap className="h-3 w-3 text-amber-400/70" />
                  <span className="text-zinc-300 font-medium">{avgScore}</span>
                </span>
              )}
              <span className="flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                {timeAgo(model.releaseDate)}
              </span>
            </div>
            <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-purple-400 group-hover:translate-x-0.5 transition-all" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
