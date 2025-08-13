'use client'

import { useState, useRef } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Mic, Copy, Sparkles, Loader2, FileText, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

export default function PromptEditor({ onEnhance, isLoading }) {
  const [prompt, setPrompt] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const textareaRef = useRef(null)
  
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
    toast.success('Copied to clipboard')
  }

  const handlePaste = async () => {
    const text = await navigator.clipboard.readText()
    setPrompt(text)
    toast.success('Pasted from clipboard')
  }

  const quickPrompts = [
    "Write a compelling product description",
    "Explain quantum computing simply",
    "Create a marketing strategy",
    "Generate creative story ideas"
  ]

  return (
    <Card className="glass border-white/[0.08] overflow-hidden">
      <div className="border-b border-white/[0.08] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <FileText className="h-4 w-4 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">Original Prompt</h2>
              <p className="text-xs text-neutral-500">Enter or paste your prompt below</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCopy}
              disabled={!prompt}
              className="h-8 w-8 text-neutral-400 hover:text-white"
            >
              <Copy className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsRecording(!isRecording)}
              className={cn(
                "h-8 w-8",
                isRecording ? "text-red-400" : "text-neutral-400 hover:text-white"
              )}
            >
              <Mic className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {prompt.length === 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="text-xs text-neutral-500">Quick starts:</span>
            {quickPrompts.map((qp, i) => (
              <button
                key={i}
                onClick={() => setPrompt(qp)}
                className="text-xs px-2 py-1 rounded-full bg-white/5 text-neutral-400 hover:bg-white/10 hover:text-white transition-colors"
              >
                {qp}
              </button>
            ))}
          </div>
        )}

        <Textarea
          ref={textareaRef}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your prompt here..."
          className={cn(
            "min-h-[180px] bg-white/[0.02] border-white/[0.08]",
            "placeholder:text-neutral-600 text-neutral-100",
            "focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20",
            "resize-none text-sm leading-relaxed"
          )}
          maxLength={maxChars}
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-xs text-neutral-500">
            <span>{wordCount} words</span>
            <span>•</span>
            <span>{charCount}/{maxChars} characters</span>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePaste}
              className="border-white/10 text-neutral-400 hover:text-white hover:bg-white/5"
            >
              Paste
            </Button>
            <Button
              onClick={handleEnhance}
              disabled={!prompt.trim() || isLoading}
              size="sm"
              className="gradient-main text-white hover:opacity-90"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                  Enhancing
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-3.5 w-3.5" />
                  Enhance
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}