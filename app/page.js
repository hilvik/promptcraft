'use client'

import { useState } from 'react'
import Header from '@/components/layout/Header'
import PromptEditor from '@/components/PromptEditor'
import EnhancementOptions from '@/components/EnhancementOptions'
import ResultDisplay from '@/components/ResultDisplay'
import usePromptStore from '@/lib/store/prompt-store'

export default function Home() {
  const [currentPrompt, setCurrentPrompt] = useState('')
  const {
    enhancedPrompts,
    enhancementOptions,
    isLoading,
    setEnhancedPrompts,
    setEnhancementOptions,
    setLoading,
  } = usePromptStore()

  const handleEnhance = async (prompt) => {
    setCurrentPrompt(prompt)
    setLoading(true)
    
    try {
      const response = await fetch('/api/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt, 
          options: enhancementOptions 
        }),
      })
      
      const data = await response.json()
      
      if (data.success) {
        setEnhancedPrompts(data.data)
        
        // Save to history
        const history = JSON.parse(localStorage.getItem('promptHistory') || '[]')
        const newEntry = {
          id: Date.now(),
          original: prompt,
          enhanced: data.data[0]?.enhanced || '',
          mode: enhancementOptions.mode,
          score: data.data[0]?.score || 0,
          timestamp: new Date().toISOString()
        }
        history.unshift(newEntry)
        localStorage.setItem('promptHistory', JSON.stringify(history.slice(0, 50)))
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleRegenerate = () => {
    if (currentPrompt) {
      handleEnhance(currentPrompt)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#000' }}>
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4" style={{ color: '#fff' }}>
              AI-Powered Prompt Enhancement
            </h1>
            <p style={{ color: '#999' }} className="max-w-2xl mx-auto">
              Transform basic prompts into optimized instructions using advanced AI techniques.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-6">
              <PromptEditor 
                onEnhance={handleEnhance} 
                isLoading={isLoading}
              />
              <EnhancementOptions 
                options={enhancementOptions}
                onChange={setEnhancementOptions}
              />
            </div>
            
            <div className="lg:col-span-2">
              <ResultDisplay 
                results={enhancedPrompts}
                onRegenerate={handleRegenerate}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}