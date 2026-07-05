import RecommendationFilter from '@/components/RecommendationFilter'
import { Wand2 } from 'lucide-react'

export default function RecommendationsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20">
            <Wand2 className="h-5 w-5 text-purple-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Öneriler</h1>
        </div>
        <p className="text-sm text-zinc-500 mt-1">İhtiyaçlarınıza göre en uygun modeli veya vibe coding aracını bulun</p>
      </div>

      <RecommendationFilter />
    </div>
  )
}
