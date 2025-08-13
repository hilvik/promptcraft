'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/layout/Header'
import PromptEditor from '@/components/PromptEditor'
import EnhancementOptions from '@/components/EnhancementOptions'
import ResultDisplay from '@/components/ResultDisplay'
import PromptAnalyzer from '@/components/PromptAnalyzer'
import TemplateLibrary from '@/components/TemplateLibrary'
import VersionComparison from '@/components/VersionComparison'
import usePromptStore from '@/lib/store/prompt-store'
import { toast } from 'sonner'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function Home() {
  const [currentPrompt, setCurrentPrompt] = useState('')
  const [analysis, setAnalysis] = useState(null)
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
    
    // Analyze prompt first
    analyzePrompt(prompt)
    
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
        toast.success('Prompt enhanced successfully!')
        
        // Save to history
        saveToHistory(prompt, data.data[0])
      } else {
        toast.error(data.error || 'Enhancement failed')
      }
    } catch (error) {
      toast.error('Failed to enhance prompt')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const analyzePrompt = (prompt) => {
    // Simple analysis logic - in production, this would be an API call
    const wordCount = prompt.split(' ').length
    const hasQuestionMark = prompt.includes('?')
    const hasSpecificDetails = /\d+|\b(specific|exact|precise)\b/i.test(prompt)
    
    setAnalysis({
      clarity: Math.min(100, 50 + wordCount * 2),
      specificity: hasSpecificDetails ? 80 : 40,
      context: wordCount > 10 ? 70 : 30,
      structure: hasQuestionMark ? 75 : 60,
      effectiveness: Math.round((50 + wordCount * 2 + (hasSpecificDetails ? 20 : 0)) / 2),
      suggestions: [
        wordCount < 10 && "Add more context to your prompt",
        !hasSpecificDetails && "Include specific details or examples",
        !hasQuestionMark && "Consider framing as a clear question",
      ].filter(Boolean),
      strengths: [
        wordCount > 5 && "Clear main objective",
        hasQuestionMark && "Well-framed question",
      ].filter(Boolean),
      weaknesses: [
        wordCount < 10 && "Lacks sufficient context",
        !hasSpecificDetails && "Could be more specific",
      ].filter(Boolean)
    })
  }

  const saveToHistory = (original, enhanced) => {
    const history = JSON.parse(localStorage.getItem('promptHistory') || '[]')
    const newEntry = {
      id: Date.now(),
      original,
      enhanced: enhanced.enhanced,
      mode: enhancementOptions.mode,
      score: enhanced.score,
      timestamp: new Date().toISOString()
    }
    history.unshift(newEntry)
    localStorage.setItem('promptHistory', JSON.stringify(history.slice(0, 50)))
  }

  const handleTemplateSelect = (template) => {
    setCurrentPrompt(template)
  }

  const handleRegenerate = () => {
    if (currentPrompt) {
      handleEnhance(currentPrompt)
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              AI-Powered Prompt Enhancement
            </h1>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              Transform basic prompts into optimized instructions using advanced AI techniques.
              Get better results from any language model.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-1 space-y-6">
              <PromptEditor 
                onEnhance={handleEnhance} 
                isLoading={isLoading}
                value={currentPrompt}
                onChange={setCurrentPrompt}
              />
              <EnhancementOptions 
                options={enhancementOptions}
                onChange={setEnhancementOptions}
              />
              {currentPrompt && (
                <PromptAnalyzer 
                  prompt={currentPrompt}
                  analysis={analysis}
                />
              )}
            </div>
            
            {/* Right Column */}
            <div className="lg:col-span-2 space-y-6">
              <Tabs defaultValue="results" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-white/[0.02]">
                  <TabsTrigger value="results">Enhanced Results</TabsTrigger>
                  <TabsTrigger value="compare">Compare Versions</TabsTrigger>
                  <TabsTrigger value="templates">Templates</TabsTrigger>
                </TabsList>
                
                <TabsContent value="results" className="mt-4">
                  <ResultDisplay 
                    results={enhancedPrompts}
                    onRegenerate={handleRegenerate}
                  />
                </TabsContent>
                
                <TabsContent value="compare" className="mt-4">
                  <VersionComparison 
                    original={currentPrompt}
                    versions={enhancedPrompts}
                  />
                </TabsContent>
                
                <TabsContent value="templates" className="mt-4">
                  <TemplateLibrary 
                    onSelectTemplate={handleTemplateSelect}
                  />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}