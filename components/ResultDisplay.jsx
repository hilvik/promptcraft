'use client'

import { useState } from 'react'
import { Copy, Download, RefreshCw, CheckCircle2, TrendingUp } from 'lucide-react'

export default function ResultDisplay({ results, onRegenerate }) {
  const [copiedIndex, setCopiedIndex] = useState(null)
  const [activeTab, setActiveTab] = useState(0)

  const handleCopy = async (text, index) => {
    await navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  if (!results || results.length === 0) {
    return (
      <div className="card-dark rounded-lg p-12">
        <div className="text-center space-y-4">
          <div className="h-20 w-20 mx-auto rounded-full flex items-center justify-center" style={{ background: 'rgba(102, 126, 234, 0.1)' }}>
            <TrendingUp className="h-10 w-10" style={{ color: '#667eea' }} />
          </div>
          <h3 className="text-xl font-semibold" style={{ color: '#999' }}>No Enhanced Prompts Yet</h3>
          <p className="text-sm max-w-sm mx-auto" style={{ color: '#666' }}>
            Enter a prompt and click enhance to see AI-powered improvements here
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="card-dark rounded-lg">
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold gradient-text">Enhanced Prompts</h2>
          <button
            onClick={onRegenerate}
            className="px-3 py-1.5 rounded text-sm flex items-center space-x-2"
            style={{ border: '1px solid #667eea', color: '#667eea' }}
          >
            <RefreshCw className="h-3 w-3" />
            <span>Regenerate</span>
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex space-x-2">
            {results.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className="px-4 py-2 rounded text-sm transition-colors"
                style={{
                  background: activeTab === index ? 'rgba(102, 126, 234, 0.2)' : '#111',
                  color: activeTab === index ? '#fff' : '#999',
                  border: `1px solid ${activeTab === index ? '#667eea' : '#333'}`
                }}
              >
                Version {index + 1}
              </button>
            ))}
          </div>

          {results[activeTab] && (
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute top-2 right-2 flex space-x-2">
                  <button
                    onClick={() => handleCopy(results[activeTab].enhanced, activeTab)}
                    className="p-2 rounded hover:bg-gray-800"
                    style={{ color: '#999' }}
                  >
                    {copiedIndex === activeTab ? (
                      <CheckCircle2 className="h-4 w-4" style={{ color: '#00ff00' }} />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    className="p-2 rounded hover:bg-gray-800"
                    style={{ color: '#999' }}
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>

                <div className="pr-20">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="px-2 py-1 rounded text-xs" style={{ background: 'rgba(102, 126, 234, 0.2)', color: '#667eea' }}>
                      Score: {results[activeTab].score}/100
                    </span>
                    <span className="px-2 py-1 rounded text-xs" style={{ border: '1px solid #333', color: '#999' }}>
                      {results[activeTab].technique}
                    </span>
                  </div>

                  <div className="p-4 rounded-lg" style={{ background: '#111', border: '1px solid #333' }}>
                    <pre className="text-sm whitespace-pre-wrap font-mono" style={{ color: '#ccc' }}>
                      {results[activeTab].enhanced}
                    </pre>
                  </div>
                </div>
              </div>

              {results[activeTab].improvements && results[activeTab].improvements.length > 0 && (
                <div className="p-4 rounded-lg" style={{ background: 'rgba(102, 126, 234, 0.05)', border: '1px solid rgba(102, 126, 234, 0.2)' }}>
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="h-4 w-4" style={{ color: '#667eea' }} />
                    <span className="font-semibold text-sm" style={{ color: '#667eea' }}>Improvements Made:</span>
                  </div>
                  <ul className="space-y-1">
                    {results[activeTab].improvements.map((improvement, i) => (
                      <li key={i} className="text-sm" style={{ color: '#999' }}>
                        • {improvement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}