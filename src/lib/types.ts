export interface BenchmarkScore {
  name: string
  score: number
  source: string
  date: string
}

export interface AIModel {
  id: string
  name: string
  provider: string
  description: string
  releaseDate: string
  parameters: string
  isFree: boolean
  freeTier: string
  category: 'chat' | 'code' | 'image' | 'video' | 'audio' | 'embedding'
  benchmarks: BenchmarkScore[]
  tags: string[]
  imageUrl?: string
  websiteUrl?: string
}

export interface VibeCodingTool {
  id: string
  name: string
  description: string
  websiteUrl: string
  platform: string[]
  pricing: string
  freeTier: string
  features: string[]
  tags: string[]
  imageUrl?: string
  category: 'ide' | 'cli' | 'web' | 'extension' | 'platform'
  releaseDate: string
}

export interface FreeToken {
  modelId: string
  modelName: string
  provider: string
  tokenAmount: string
  rateLimit: string
  features: string[]
  lastUpdated: string
}

export interface StrongestModel {
  model: AIModel
  score: number
  benchmarkName: string
  updatedAt: string
}

export interface RecommendationFilters {
  taskType?: string[]
  platform?: string[]
  isFree?: boolean
  category?: string[]
  maxBudget?: string
}
