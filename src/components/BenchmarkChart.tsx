'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { AIModel } from '@/lib/types'
import { useId } from 'react'

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ec4899']

export default function BenchmarkChart({ models }: { models: AIModel[] }) {
  const id = useId()

  const benchmarkNames = Array.from(
    new Set(models.flatMap(m => m.benchmarks.map(b => b.name)))
  )

  const chartData = benchmarkNames.map(name => {
    const entry: Record<string, string | number> = { name }
    models.forEach(m => {
      const bm = m.benchmarks.find(b => b.name === name)
      if (bm) entry[m.name] = bm.score
    })
    return entry
  })

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} barGap={4}>
          <CartesianGrid strokeDasharray="4 4" stroke="#1e1e3a" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: '#8888aa', fontSize: 12 }}
            axisLine={{ stroke: '#1e1e3a' }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: '#8888aa', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}
            contentStyle={{
              background: '#0f0f2a',
              border: '1px solid #2a2a4a',
              borderRadius: '12px',
              color: '#fafafa',
            }}
          />
          <Legend
            wrapperStyle={{ paddingTop: '12px' }}
            formatter={(value: string) => (
              <span style={{ color: '#8888aa', fontSize: '12px' }}>{value}</span>
            )}
          />
          {models.map((m, i) => (
            <Bar
              key={`${id}-${m.id}`}
              dataKey={m.name}
              fill={COLORS[i % COLORS.length]}
              radius={[6, 6, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
