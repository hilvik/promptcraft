import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const { prompt } = await request.json()
    
    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }
    
    // Simple analysis logic
    const wordCount = prompt.split(' ').length
    const charCount = prompt.length
    const hasQuestionMark = prompt.includes('?')
    const hasSpecificDetails = /\d+|\b(specific|exact|precise)\b/i.test(prompt)
    const hasContext = wordCount > 15
    
    const analysis = {
      clarity: Math.min(100, 40 + wordCount * 3),
      specificity: hasSpecificDetails ? 85 : 45,
      context: hasContext ? 80 : 40,
      structure: hasQuestionMark ? 75 : 55,
      effectiveness: Math.round((50 + wordCount * 2 + (hasSpecificDetails ? 20 : 0)) / 2),
      wordCount,
      charCount,
      suggestions: generateSuggestions(prompt),
      strengths: identifyStrengths(prompt),
      weaknesses: identifyWeaknesses(prompt)
    }
    
    return NextResponse.json({ 
      success: true, 
      data: analysis 
    })
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze prompt' },
      { status: 500 }
    )
  }
}

function generateSuggestions(prompt) {
  const suggestions = []
  const wordCount = prompt.split(' ').length
  
  if (wordCount < 10) {
    suggestions.push("Add more context and details to your prompt")
  }
  if (!/\d+|\b(specific|exact|precise)\b/i.test(prompt)) {
    suggestions.push("Include specific requirements or constraints")
  }
  if (!prompt.includes('?')) {
    suggestions.push("Frame your request as a clear question or instruction")
  }
  if (!/example|format|style/i.test(prompt)) {
    suggestions.push("Specify the desired format or style of the response")
  }
  
  return suggestions
}

function identifyStrengths(prompt) {
  const strengths = []
  const wordCount = prompt.split(' ').length
  
  if (wordCount > 10) {
    strengths.push("Good amount of context provided")
  }
  if (prompt.includes('?')) {
    strengths.push("Clear question format")
  }
  if (/please|could|would/i.test(prompt)) {
    strengths.push("Polite tone")
  }
  
  return strengths
}

function identifyWeaknesses(prompt) {
  const weaknesses = []
  const wordCount = prompt.split(' ').length
  
  if (wordCount < 5) {
    weaknesses.push("Too brief - lacks context")
  }
  if (wordCount > 100) {
    weaknesses.push("May be too verbose")
  }
  if (!/\b(what|how|why|when|where|who)\b/i.test(prompt)) {
    weaknesses.push("Lacks clear question words")
  }
  
  return weaknesses
}