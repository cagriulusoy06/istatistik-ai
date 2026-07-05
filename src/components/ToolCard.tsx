import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { VibeCodingTool } from '@/lib/types'
import { Code, ExternalLink, ChevronRight } from 'lucide-react'

export default function ToolCard({ tool }: { tool: VibeCodingTool }) {
  return (
    <a href={tool.websiteUrl} target="_blank" rel="noopener noreferrer">
      <Card className="group h-full hover:border-blue-500/30 transition-all duration-300">
        <CardContent className="p-5 flex flex-col h-full">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
                <Code className="h-4 w-4 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-white group-hover:text-blue-300 transition-colors">
                  {tool.name}
                </h3>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-zinc-600 group-hover:text-blue-400 transition-colors" />
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2 mb-4 flex-1">
            {tool.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            <Badge variant="blue" className="text-[10px]">{tool.category}</Badge>
            {tool.platform.slice(0, 2).map((p) => (
              <Badge key={p} variant="muted" className="text-[10px]">{p}</Badge>
            ))}
            {tool.pricing && (
              <Badge variant="amber" className="text-[10px]">{tool.pricing}</Badge>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#1e1e3a]">
            {tool.freeTier ? (
              <span className="text-[10px] text-emerald-400/80 font-medium truncate">
                🆓 {tool.freeTier}
              </span>
            ) : (
              <span />
            )}
            <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
          </div>
        </CardContent>
      </Card>
    </a>
  )
}
