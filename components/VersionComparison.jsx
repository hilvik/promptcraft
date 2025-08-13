'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  GitCompare, 
  Copy, 
  Check,
  ArrowRight,
  Sparkles,
  TrendingUp
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

export default function VersionComparison({ original, versions }) {
  const [selectedVersions, setSelectedVersions] = useState([0, 1])
  const [copiedIndex, setCopiedIndex] = useState(null)
  const [viewMode, setViewMode] = useState('side-by-side') // 'side-by-side' or 'diff'

  const handleCopy = async (text, index) => {
    await navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    toast.success('Copied to clipboard')
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const handleVersionSelect = (index) => {
    if (selectedVersions.includes(index)) {
      setSelectedVersions(selectedVersions.filter(v => v !== index))
    } else if (selectedVersions.length < 2) {
      setSelectedVersions([...selectedVersions, index])
    } else {
      setSelectedVersions([selectedVersions[1], index])
    }
  }

  const getDifferences = (text1, text2) => {
    // Simple diff visualization - in production, use a proper diff library
    const words1 = text1.split(' ')
    const words2 = text2.split(' ')
    const maxLength = Math.max(words1.length, words2.length)
    const differences = []
    
    for (let i = 0; i < maxLength; i++) {
      if (words1[i] !== words2[i]) {
        differences.push(i)
      }
    }
    
    return differences.length
  }

  if (!versions || versions.length === 0) return null

  return (
    <Card className="glass border-white/[0.08] overflow-hidden">
      <div className="border-b border-white/[0.08] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <GitCompare className="h-4 w-4 text-blue-400" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">Version Comparison</h2>
              <p className="text-xs text-neutral-500">Compare and select the best version</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button
              size="sm"
              variant={viewMode === 'side-by-side' ? 'default' : 'outline'}
              onClick={() => setViewMode('side-by-side')}
              className="text-xs"
            >
              Side by Side
            </Button>
            <Button
              size="sm"
              variant={viewMode === 'diff' ? 'default' : 'outline'}
              onClick={() => setViewMode('diff')}
              className="text-xs"
            >
              Differences
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Version Selector */}
        <div className="flex flex-wrap gap-2 mb-4">
          {versions.map((version, index) => (
            <button
              key={index}
              onClick={() => handleVersionSelect(index)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                selectedVersions.includes(index)
                  ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                  : "bg-white/5 text-neutral-400 border border-white/10 hover:bg-white/10"
              )}
            >
              <div className="flex items-center space-x-2">
                {selectedVersions.includes(index) && (
                  <Check className="h-3 w-3" />
                )}
                <span>Version {index + 1}</span>
                <Badge variant="secondary" className="ml-1 px-1 py-0">
                  {version.score}%
                </Badge>
              </div>
            </button>
          ))}
        </div>

        {/* Comparison View */}
        {viewMode === 'side-by-side' ? (
          <div className="grid md:grid-cols-2 gap-4">
            {selectedVersions.slice(0, 2).map((versionIndex) => {
              const version = versions[versionIndex]
              return (
                <div key={versionIndex} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-indigo-500/20 text-indigo-400">
                        Version {versionIndex + 1}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {version.technique}
                      </Badge>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleCopy(version.enhanced, versionIndex)}
                      className="h-7 w-7"
                    >
                      {copiedIndex === versionIndex ? (
                        <Check className="h-3 w-3 text-green-400" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-black/30 border border-white/[0.05]">
                    <p className="text-sm text-neutral-300 font-mono leading-relaxed">
                      {version.enhanced}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-xs text-neutral-500">
                      <TrendingUp className="h-3 w-3" />
                      <span>Improvements:</span>
                    </div>
                    <ul className="space-y-1">
                      {version.improvements?.map((improvement, i) => (
                        <li key={i} className="text-xs text-neutral-400 flex items-start">
                          <ArrowRight className="h-3 w-3 mr-1 mt-0.5 text-indigo-400" />
                          {improvement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-black/30 border border-white/[0.05]">
              <h4 className="text-xs font-medium text-neutral-400 mb-2">Original</h4>
              <p className="text-sm text-neutral-500 font-mono">{original}</p>
            </div>
            <div className="flex items-center justify-center">
              <ArrowRight className="h-4 w-4 text-neutral-600" />
            </div>
            {selectedVersions.slice(0, 1).map((versionIndex) => {
              const version = versions[versionIndex]
              const diffCount = getDifferences(original, version.enhanced)
              return (
                <div key={versionIndex} className="p-4 rounded-lg bg-black/30 border border-white/[0.05]">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xs font-medium text-neutral-400">
                      Enhanced Version {versionIndex + 1}
                    </h4>
                    <Badge className="bg-indigo-500/20 text-indigo-400">
                      {diffCount} changes
                    </Badge>
                  </div>
                  <p className="text-sm text-neutral-300 font-mono">{version.enhanced}</p>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </Card>
  )
}