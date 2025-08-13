import { NextResponse } from 'next/server'
import { enhancePrompt } from '@/lib/api/gemini-client'

export async function POST(request) {
  try {
    const { prompt, options } = await request.json()
    
    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }
    
    const enhanced = await enhancePrompt(prompt, options)
    
    return NextResponse.json({ 
      success: true, 
      data: enhanced 
    })
  } catch (error) {
    console.error('Enhancement error:', error)
    return NextResponse.json(
      { error: 'Failed to enhance prompt' },
      { status: 500 }
    )
  }
}