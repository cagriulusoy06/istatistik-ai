import { notFound } from 'next/navigation'
import { getToolById, getTools } from '@/lib/data'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import { ArrowLeft, Code, ExternalLink, Globe, CheckCircle2, Gift } from 'lucide-react'
import Link from 'next/link'

export function generateStaticParams() {
  return getTools().map(t => ({ slug: t.id }))
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = getToolById(slug)
  if (!tool) notFound()

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/araclar"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-white transition-colors mb-8 group"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" /> Tüm Araçlar
      </Link>

      <div className="flex items-start justify-between mb-8">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20">
            <Code className="h-8 w-8 text-blue-400" />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-bold text-white">{tool.name}</h1>
              <Badge variant="amber" className="text-sm px-3 py-1">{tool.pricing}</Badge>
            </div>
          </div>
        </div>
        <a
          href={tool.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 transition-colors"
        >
          Siteye Git <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-4">
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Kategori</p>
            <Badge variant="blue">{tool.category}</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Platform</p>
            <div className="flex gap-1 flex-wrap">
              {tool.platform.map(p => (
                <Badge key={p} variant="muted" className="flex items-center gap-1">
                  <Globe className="h-3 w-3" /> {p}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Çıkış Tarihi</p>
            <p className="text-sm font-medium text-white">{formatDate(tool.releaseDate)}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-8">
        <CardContent className="p-6">
          <p className="text-sm text-zinc-300 leading-relaxed mb-4">{tool.description}</p>
          <div className="flex flex-wrap gap-2">
            {tool.tags.map(tag => (
              <Badge key={tag} variant="muted" className="text-xs">{tag}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <div className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <CheckCircle2 className="h-4 w-4 text-blue-400" />
            </div>
            Özellikler
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tool.features.map((f, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-[#1e1e3a]">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span className="text-sm text-zinc-300">{f}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {tool.freeTier && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <Gift className="h-4 w-4 text-emerald-400" />
              </div>
              Ücretsiz Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-emerald-400 font-medium">{tool.freeTier}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
