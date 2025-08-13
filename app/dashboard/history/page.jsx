'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/layout/Header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Clock, 
  Search, 
  Filter,
  Copy,
  Trash2,
  ExternalLink,
  Calendar,
  BarChart3
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [history, setHistory] = useState([])

  useEffect(() => {
    // Load history from localStorage
    const savedHistory = localStorage.getItem('promptHistory')
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory))
    }
  }, [])

  const filteredHistory = history.filter(item =>
    item.original.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.enhanced.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleCopy = async (text) => {
    await navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard')
  }

  const handleDelete = (id) => {
    const newHistory = history.filter(item => item.id !== id)
    setHistory(newHistory)
    localStorage.setItem('promptHistory', JSON.stringify(newHistory))
    toast.success('Deleted from history')
  }

  const handleClearAll = () => {
    setHistory([])
    localStorage.removeItem('promptHistory')
    toast.success('History cleared')
  }

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white mb-2">Prompt History</h1>
              <p className="text-neutral-400 text-sm">
                View and manage your enhancement history
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="px-3 py-1">
                {history.length} prompts
              </Badge>
              {history.length > 0 && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleClearAll}
                  className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-3 w-3 mr-2" />
                  Clear All
                </Button>
              )}
            </div>
          </div>

          <Card className="glass border-white/[0.08]">
            <div className="p-4 border-b border-white/[0.08]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-500" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search history..."
                  className="pl-9 bg-white/[0.02] border-white/[0.08]"
                />
              </div>
            </div>

            <ScrollArea className="h-[600px]">
              <div className="p-4 space-y-3">
                {filteredHistory.length === 0 ? (
                  <div className="text-center py-12">
                    <Clock className="h-12 w-12 text-neutral-600 mx-auto mb-4" />
                    <p className="text-neutral-400">No history yet</p>
                    <p className="text-neutral-500 text-sm mt-1">
                      Your enhanced prompts will appear here
                    </p>
                  </div>
                ) : (
                  filteredHistory.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-lg bg-white/[0.02] border border-white/[0.08] hover:bg-white/[0.04] transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Badge variant="outline" className="text-xs">
                            {item.mode}
                          </Badge>
                          <span className="text-xs text-neutral-500">
                            <Calendar className="h-3 w-3 inline mr-1" />
                            {new Date(item.timestamp).toLocaleDateString()}
                          </span>
                          <span className="text-xs text-neutral-500">
                            <BarChart3 className="h-3 w-3 inline mr-1" />
                            Score: {item.score}%
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => handleCopy(item.enhanced)}
                            className="h-7 w-7"
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => handleDelete(item.id)}
                            className="h-7 w-7 text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-neutral-500 mb-1">Original:</p>
                          <p className="text-sm text-neutral-400 line-clamp-2">
                            {item.original}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-neutral-500 mb-1">Enhanced:</p>
                          <p className="text-sm text-neutral-300 line-clamp-3">
                            {item.enhanced}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </Card>
        </div>
      </div>
    </>
  )
}