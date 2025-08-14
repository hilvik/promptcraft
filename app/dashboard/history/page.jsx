'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/layout/Header'
import { Clock, Search, Copy, Trash2, Calendar, BarChart3 } from 'lucide-react'

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [history, setHistory] = useState([])

  useEffect(() => {
    const savedHistory = localStorage.getItem('promptHistory')
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory))
    }
  }, [])

  const filteredHistory = history.filter(item =>
    item.original?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.enhanced?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleCopy = async (text) => {
    await navigator.clipboard.writeText(text)
  }

  const handleDelete = (id) => {
    const newHistory = history.filter(item => item.id !== id)
    setHistory(newHistory)
    localStorage.setItem('promptHistory', JSON.stringify(newHistory))
  }

  const handleClearAll = () => {
    setHistory([])
    localStorage.removeItem('promptHistory')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#000' }}>
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2" style={{ color: '#fff' }}>
                Prompt History
              </h1>
              <p style={{ color: '#999' }} className="text-sm">
                View and manage your enhancement history
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded text-sm" style={{ background: '#222', color: '#999' }}>
                {history.length} prompts
              </span>
              {history.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="px-3 py-1 rounded text-sm"
                  style={{ background: '#330000', color: '#ff6666' }}
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          <div className="card-dark rounded-lg">
            <div className="p-4" style={{ borderBottom: '1px solid #333' }}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: '#666' }} />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search history..."
                  className="w-full pl-9 pr-3 py-2 rounded"
                  style={{ background: '#111', border: '1px solid #333', color: '#fff' }}
                />
              </div>
            </div>

            <div className="p-4 space-y-3" style={{ maxHeight: '600px', overflowY: 'auto' }}>
              {filteredHistory.length === 0 ? (
                <div className="text-center py-12">
                  <Clock className="h-12 w-12 mx-auto mb-4" style={{ color: '#666' }} />
                  <p style={{ color: '#999' }}>No history yet</p>
                </div>
              ) : (
                filteredHistory.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-lg"
                    style={{ background: '#111', border: '1px solid #333' }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="text-xs px-2 py-1 rounded" style={{ background: '#222', color: '#999' }}>
                          {item.mode}
                        </span>
                        <span className="text-xs" style={{ color: '#666' }}>
                          <Calendar className="h-3 w-3 inline mr-1" />
                          {new Date(item.timestamp).toLocaleDateString()}
                        </span>
                        <span className="text-xs" style={{ color: '#666' }}>
                          <BarChart3 className="h-3 w-3 inline mr-1" />
                          Score: {item.score}%
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleCopy(item.enhanced)}
                          className="p-1 rounded hover:bg-gray-800"
                        >
                          <Copy className="h-3 w-3" style={{ color: '#999' }} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-1 rounded hover:bg-red-900"
                        >
                          <Trash2 className="h-3 w-3" style={{ color: '#ff6666' }} />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <p className="text-xs mb-1" style={{ color: '#666' }}>Original:</p>
                        <p className="text-sm" style={{ color: '#999' }}>
                          {item.original}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs mb-1" style={{ color: '#666' }}>Enhanced:</p>
                        <p className="text-sm" style={{ color: '#ccc' }}>
                          {item.enhanced}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}