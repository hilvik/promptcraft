'use client'

import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  Target, 
  AlertCircle, 
  CheckCircle2, 
  TrendingUp,
  Brain,
  Lightbulb
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function PromptAnalyzer({ prompt, analysis }) {
  if (!prompt) return null

  const metrics = analysis || {
    clarity: 75,
    specificity: 60,
    context: 80,
    structure: 70,
    effectiveness: 72,
    suggestions: [
      "Add more specific details about the desired outcome",
      "Include examples to guide the response",
      "Specify the format you want the answer in"
    ],
    strengths: [
      "Clear main objective",
      "Good use of context"
    ],
    weaknesses: [
      "Could be more specific",
      "Missing output format specification"
    ]
  }

  const overallScore = Math.round(
    (metrics.clarity + metrics.specificity + metrics.context + 
     metrics.structure + metrics.effectiveness) / 5
  )

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-emerald-500/10'
    if (score >= 60) return 'bg-yellow-500/10'
    return 'bg-red-500/10'
  }

  return (
    <Card className="glass border-white/[0.08] overflow-hidden">
      <div className="border-b border-white/[0.08] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <Brain className="h-4 w-4 text-purple-400" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">Prompt Analysis</h2>
              <p className="text-xs text-neutral-500">AI-powered quality assessment</p>
            </div>
          </div>
          <div className={cn(
            "px-3 py-1.5 rounded-full text-sm font-semibold",
            getScoreBg(overallScore),
            getScoreColor(overallScore)
          )}>
            {overallScore}/100
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Metrics */}
        <div className="space-y-3">
          {[
            { name: 'Clarity', value: metrics.clarity, icon: Target },
            { name: 'Specificity', value: metrics.specificity, icon: Target },
            { name: 'Context', value: metrics.context, icon: Target },
            { name: 'Structure', value: metrics.structure, icon: Target },
            { name: 'Effectiveness', value: metrics.effectiveness, icon: TrendingUp },
          ].map((metric) => {
            const Icon = metric.icon
            return (
              <div key={metric.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <Icon className="h-3 w-3 text-neutral-500" />
                    <span className="text-neutral-400">{metric.name}</span>
                  </div>
                  <span className={cn("font-medium", getScoreColor(metric.value))}>
                    {metric.value}%
                  </span>
                </div>
                <Progress 
                  value={metric.value} 
                  className="h-1 bg-white/5"
                />
              </div>
            )
          })}
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <div className="flex items-center space-x-1 text-xs font-medium text-emerald-400">
              <CheckCircle2 className="h-3 w-3" />
              <span>Strengths</span>
            </div>
            <div className="space-y-1">
              {metrics.strengths.map((strength, i) => (
                <div key={i} className="text-xs text-neutral-400 pl-4">
                  • {strength}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-1 text-xs font-medium text-yellow-400">
              <AlertCircle className="h-3 w-3" />
              <span>Improvements</span>
            </div>
            <div className="space-y-1">
              {metrics.weaknesses.map((weakness, i) => (
                <div key={i} className="text-xs text-neutral-400 pl-4">
                  • {weakness}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div className="space-y-2 pt-2 border-t border-white/[0.08]">
          <div className="flex items-center space-x-1 text-xs font-medium text-indigo-400">
            <Lightbulb className="h-3 w-3" />
            <span>Suggestions</span>
          </div>
          <div className="space-y-2">
            {metrics.suggestions.map((suggestion, i) => (
              <div key={i} className="flex items-start space-x-2">
                <span className="text-indigo-400 text-xs">→</span>
                <span className="text-xs text-neutral-400">{suggestion}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}