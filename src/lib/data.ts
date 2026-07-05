import { AIModel, VibeCodingTool, FreeToken, StrongestModel } from './types'
import modelsData from '../../data/models.json'
import toolsData from '../../data/tools.json'
import freeTokensData from '../../data/free-tokens.json'

const models = modelsData as AIModel[]
const tools = toolsData as VibeCodingTool[]
const freeTokens = freeTokensData as FreeToken[]

export function getModels(): AIModel[] {
  return models
}

export function getFreeModels(): AIModel[] {
  return models.filter(m => m.isFree)
}

export function getModelById(id: string): AIModel | undefined {
  return models.find(m => m.id === id)
}

export function getNewModels(days: number = 7): AIModel[] {
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - days)
  return models.filter(m => new Date(m.releaseDate) >= cutoff)
    .sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime())
}

export function getTools(): VibeCodingTool[] {
  return tools
}

export function getToolById(id: string): VibeCodingTool | undefined {
  return tools.find(t => t.id === id)
}

export function getNewTools(days: number = 30): VibeCodingTool[] {
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - days)
  return tools.filter(t => new Date(t.releaseDate) >= cutoff)
    .sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime())
}

export function getFreeTokens(): FreeToken[] {
  return freeTokens
}

export function getStrongestFreeModel(): StrongestModel {
  const freeModels = getFreeModels()
  let strongest: StrongestModel = {
    model: freeModels[0],
    score: 0,
    benchmarkName: 'MMLU',
    updatedAt: new Date().toISOString()
  }

  for (const model of freeModels) {
    const mmlu = model.benchmarks.find(b => b.name === 'MMLU')
    if (mmlu && mmlu.score > strongest.score) {
      strongest = { model, score: mmlu.score, benchmarkName: 'MMLU', updatedAt: new Date().toISOString() }
    }
  }

  return strongest
}

export function getBenchmarkNames(): string[] {
  const names = new Set<string>()
  models.forEach(m => m.benchmarks.forEach(b => names.add(b.name)))
  return Array.from(names)
}

export function getCategories(): string[] {
  return Array.from(new Set(models.map(m => m.category)))
}

export function getProviders(): string[] {
  return Array.from(new Set(models.map(m => m.provider)))
}

export function recommendModels(filters: {
  taskType?: string[]
  isFree?: boolean
  category?: string[]
}): AIModel[] {
  let result = [...models]

  if (filters.isFree) result = result.filter(m => m.isFree)
  if (filters.category && filters.category.length > 0) {
    result = result.filter(m => filters.category!.includes(m.category))
  }
  if (filters.taskType && filters.taskType.length > 0) {
    result = result.filter(m =>
      m.tags.some(t => filters.taskType!.some(ft => t.toLowerCase().includes(ft.toLowerCase())))
    )
  }

  return result.sort((a, b) => {
    const aScore = a.benchmarks.reduce((s, bm) => s + bm.score, 0) / (a.benchmarks.length || 1)
    const bScore = b.benchmarks.reduce((s, bm) => s + bm.score, 0) / (b.benchmarks.length || 1)
    return bScore - aScore
  })
}

export function recommendTools(filters: {
  platform?: string[]
  category?: string[]
  isFree?: boolean
}): VibeCodingTool[] {
  let result = [...tools]

  if (filters.platform && filters.platform.length > 0) {
    result = result.filter(t =>
      t.platform.some(p => filters.platform!.includes(p))
    )
  }
  if (filters.category && filters.category.length > 0) {
    result = result.filter(t => filters.category!.includes(t.category))
  }

  return result
}
