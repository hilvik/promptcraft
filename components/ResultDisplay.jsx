'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Copy, Download, RefreshCw, CheckCircle2, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

export default function ResultDisplay({ results, onRegenerate }) {
  const [copiedIndex, setCopiedIndex] = useState(null)

  const handleCopy = async (text, index) => {
    await navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    toast.success('Copied to clipboard!')
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  if (!results || results.length === 0) {
    return (
      <Card className="bg-black/50 border-green-500/20 p-12">
        <div className="text-center space-y-4">
          <div className="h-20 w-20 mx-auto rounded-full bg-green-500/10 flex items-center justify-center">
            <TrendingUp className="h-10 w-10 text-green-500/50" />
          </div>
          <h3 className="text-xl font-semibold text-gray-400">No Enhanced Prompts Yet</h3>
          <p className="text-sm text-gray-600 max-w-sm mx-auto">
            Enter a prompt and click enhance to see AI-powered improvements here
          </p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="bg-black/50 border-green-500/20">
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-green-400">Enhanced Prompts</h2>
          <Button
            onClick={onRegenerate}
            variant="outline"
            size="sm"
            className="border-green-500/30 text-green-400 hover:bg-green-500/10"
          >
            <RefreshCw className="h-3 w-3 mr-2" />
            Regenerate
          </Button>
        </div>

        <Tabs defaultValue="0" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-black/50">
            {results.map((_, index) => (
              <TabsTrigger
                key={index}
                value={index.toString()}
                className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
              >
                Version {index + 1}
              </TabsTrigger>
            ))}
          </TabsList>

          {results.map((result, index) => (
            <TabsContent key={index} value={index.toString()} className="space-y-4 mt-4">
              <div className="relative">
                <div className="absolute top-2 right-2 flex space-x-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCopy(result.enhanced, index)}
                    className="text-gray-400 hover:text-green-400"
                  >
                    {copiedIndex === index ? (
                      <CheckCircle2 className="h-4 w-4 text-green-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-gray-400 hover:text-green-400"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>

                <div className="pr-20">
                  <div className="flex items-center space-x-2 mb-3">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      Score: {result.score}/100
                    </Badge>
                    <Badge variant="outline" className="border-green-500/30 text-gray-400">
                      {result.technique}
                    </Badge>
                  </div>

                  <div className="bg-black/60 border border-green-500/10 rounded-lg p-4">
                    <pre className="text-sm text-gray-100 whitespace-pre-wrap font-mono">
                      {result.enhanced}
                    </pre>
                  </div>
                </div>
              </div>

              {result.improvements && result.improvements.length > 0 && (
                <Alert className="bg-green-500/5 border-green-500/20">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <AlertDescription className="text-gray-300">
                    <span className="font-semibold text-green-400 block mb-2">Improvements Made:</span>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      {result.improvements.map((improvement, i) => (
                        <li key={i} className="text-gray-400">{improvement}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Card>
  )
}