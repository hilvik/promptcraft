'use client'

import { useState } from 'react'
import { Mic, Copy, Zap, Loader2 } from 'lucide-react'

export default function PromptEditor({ onEnhance, isLoading }) {
  const [prompt, setPrompt] = useState('')
  
  const charCount = prompt.length
  const maxChars = 5000
  const wordCount = prompt.trim().split(/\s+/).filter(Boolean).length

  const handleEnhance = () => {
    if (prompt.trim() && !isLoading) {
      onEnhance(prompt)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt)
  }

  const quickPrompts = [
    "Write a compelling product description",
    "Explain quantum computing simply",
    "Create a marketing strategy",
    "Generate creative story ideas"
  ]

  return (
    <div className="card-dark rounded-lg overflow-hidden">
      <div className="p-4" style={{ borderBottom: '1px solid #333' }}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold" style={{ color: '#fff' }}>Original Prompt</h2>
            <p className="text-xs" style={{ color: '#666' }}>Enter or paste your prompt below</p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              disabled={!prompt}
              className="p-2 rounded hover:bg-gray-800 disabled:opacity-50"
              style={{ color: '#999' }}
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
            <button
              className="p-2 rounded hover:bg-gray-800"
              style={{ color: '#999' }}
            >
              <Mic className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {prompt.length === 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="text-xs" style={{ color: '#666' }}>Quick starts:</span>
            {quickPrompts.map((qp, i) => (
              <button
                key={i}
                onClick={() => setPrompt(qp)}
                className="text-xs px-2 py-1 rounded-full transition-colors"
                style={{ background: '#222', color: '#999' }}
              >
                {qp}
              </button>
            ))}
          </div>
        )}

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your prompt here..."
          className="w-full min-h-[180px] p-3 rounded resize-none"
          style={{
            background: '#111',
            border: '1px solid #333',
            color: '#fff'
          }}
          maxLength={maxChars}
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-xs" style={{ color: '#666' }}>
            <span>{wordCount} words</span>
            <span>•</span>
            <span>{charCount}/{maxChars} characters</span>
          </div>

          <button
            onClick={handleEnhance}
            disabled={!prompt.trim() || isLoading}
            className="px-4 py-2 rounded gradient-main text-white text-sm font-medium disabled:opacity-50 flex items-center space-x-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Enhancing</span>
              </>
            ) : (
              <>
                <Zap className="h-3.5 w-3.5" />
                <span>Enhance</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}