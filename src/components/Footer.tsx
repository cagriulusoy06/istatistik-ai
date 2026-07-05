import { Sparkles } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e3a] bg-[#0a0a1a]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span className="text-sm font-medium">
              Free<span className="text-purple-400">AI</span>Hub
            </span>
          </div>
          <p className="text-xs text-zinc-500">
            Her gün güncellenen ücretsiz AI modelleri ve vibe coding araçları.
          </p>
        </div>
      </div>
    </footer>
  )
}
